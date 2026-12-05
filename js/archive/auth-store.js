/* ==========================================================================
   RADREF — MOTOR DE AUTENTICAÇÃO & ARMAZENAMENTO HÍBRIDO (IndexedDB + Supabase)
   - Funciona 100% offline/estático (GitHub Pages) com IndexedDB + Web Crypto PBKDF2
   - Suporta sincronização opcional em nuvem via Supabase Auth + REST + Storage
   ========================================================================== */
(function initRadRefStore() {
  const DB_NAME = 'RadRefArchiveDB';
  const DB_VERSION = 1;
  const SESSION_KEY = 'radref_archive_session_v1';
  const CLOUD_CFG_KEY = 'radref_supabase_cfg_v1';

  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB não suportado neste navegador.'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains('users')) {
          const us = db.createObjectStore('users', { keyPath: 'email' });
          us.createIndex('by_id', 'id', { unique: true });
        }
        if (!db.objectStoreNames.contains('cases')) {
          const cs = db.createObjectStore('cases', { keyPath: 'id' });
          cs.createIndex('by_user', 'userId', { unique: false });
          cs.createIndex('by_disease', 'diseaseKey', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Erro ao abrir banco local IndexedDB.'));
    });
    return dbPromise;
  }

  function idbTx(storeName, mode, fn) {
    return openDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      let out;
      try {
        out = fn(store);
      } catch (err) {
        reject(err);
        return;
      }
      if (out && typeof out.onsuccess !== 'undefined') {
        out.onsuccess = () => resolve(out.result);
        out.onerror = () => reject(out.error);
      } else {
        tx.oncomplete = () => resolve(out);
        tx.onerror = () => reject(tx.error);
      }
    }));
  }

  function randomId(prefix = 'id') {
    const arr = new Uint8Array(8);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    const hex = Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
    return `${prefix}_${Date.now().toString(36)}_${hex}`;
  }

  function bytesToHex(buf) {
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
    return out;
  }

  async function hashPassword(password, saltHex) {
    const salt = saltHex ? hexToBytes(saltHex) : (() => {
      const s = new Uint8Array(16);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(s);
      else for (let i = 0; i < 16; i++) s[i] = Math.floor(Math.random() * 256);
      return s;
    })();
    const usedSaltHex = bytesToHex(salt);

    if (window.crypto && crypto.subtle) {
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
        keyMat,
        256
      );
      return { salt: usedSaltHex, hash: 'pbkdf2$' + bytesToHex(bits) };
    }

    // Fallback determinístico para contextos HTTP não-localhost sem crypto.subtle
    let h = 2166136261;
    const raw = usedSaltHex + ':' + password;
    for (let i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return { salt: usedSaltHex, hash: 'fnv$' + (h >>> 0).toString(16).padStart(8, '0') };
  }

  function normKey(str) {
    return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  /* ---------- Configuração Supabase (Nuvem Opcional) ---------- */
  function getCloudConfig() {
    try {
      const raw = localStorage.getItem(CLOUD_CFG_KEY);
      if (!raw) return { enabled: false, url: '', anonKey: '', bucket: 'radref-images' };
      const parsed = JSON.parse(raw);
      return {
        enabled: Boolean(parsed.enabled && parsed.url && parsed.anonKey),
        url: String(parsed.url || '').replace(/\/+$/, ''),
        anonKey: String(parsed.anonKey || '').trim(),
        bucket: String(parsed.bucket || 'radref-images').trim() || 'radref-images'
      };
    } catch (_) {
      return { enabled: false, url: '', anonKey: '', bucket: 'radref-images' };
    }
  }

  function saveCloudConfig(cfg) {
    const clean = {
      enabled: Boolean(cfg.enabled && cfg.url && cfg.anonKey),
      url: String(cfg.url || '').trim().replace(/\/+$/, ''),
      anonKey: String(cfg.anonKey || '').trim(),
      bucket: String(cfg.bucket || 'radref-images').trim() || 'radref-images'
    };
    localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(clean));
    // Ao mudar modo, encerra sessão atual para evitar mistura local vs nuvem
    clearSession();
    return clean;
  }

  /* ---------- Sessão ---------- */
  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !s.userId || !s.email) return null;
      return s;
    } catch (_) {
      return null;
    }
  }

  function setSession(sessionObj) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  /* ---------- Otimização de Imagem (Canvas -> JPEG HD até 1600px) ---------- */
  function optimizeImageFile(file, maxSide = 1600, quality = 0.86) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Selecione um arquivo de imagem válido (JPG, PNG, WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Não foi possível ler o arquivo de imagem.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Arquivo de imagem corrompido ou formato não suportado.'));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            const scale = maxSide / Math.max(w, h);
            w = Math.max(1, Math.round(w * scale));
            h = Math.max(1, Math.round(h * scale));
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            id: randomId('img'),
            name: file.name || 'imagem.jpg',
            mime: 'image/jpeg',
            width: w,
            height: h,
            caption: '',
            dataUrl
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Helpers Supabase REST ---------- */
  async function sbFetch(path, opts = {}) {
    const cfg = getCloudConfig();
    if (!cfg.enabled) throw new Error('Supabase não configurado.');
    const session = getSession();
    const headers = Object.assign({
      'apikey': cfg.anonKey,
      'Content-Type': 'application/json'
    }, opts.headers || {});
    if (session && session.mode === 'cloud' && session.accessToken && !headers.Authorization) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }
    const res = await fetch(`${cfg.url}${path}`, Object.assign({}, opts, { headers }));
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch (_) {}
    if (!res.ok) {
      const msg = (json && (json.error_description || json.msg || json.message || json.error)) || `Erro HTTP ${res.status}`;
      throw new Error(msg);
    }
    return json;
  }

  /* ---------- Auth: Cadastro / Login / Logout ---------- */
  async function register({ name, email, crm, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();
    const cleanCrm = String(crm || '').trim();
    if (!cleanName || cleanName.length < 2) throw new Error('Informe seu nome completo.');
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Informe um e-mail válido.');
    if (!password || password.length < 6) throw new Error('A senha deve ter no mínimo 6 caracteres.');

    const cfg = getCloudConfig();
    if (cfg.enabled) {
      const data = await sbFetch('/auth/v1/signup', {
        method: 'POST',
        body: JSON.stringify({
          email: cleanEmail,
          password,
          data: { full_name: cleanName, crm: cleanCrm }
        })
      });
      if (!data.access_token) {
        return {
          needsEmailConfirm: true,
          message: 'Conta criada na nuvem! Confirme o link enviado ao seu e-mail e depois faça login.'
        };
      }
      const sess = {
        mode: 'cloud',
        userId: data.user.id,
        email: data.user.email,
        name: cleanName,
        crm: cleanCrm,
        accessToken: data.access_token,
        refreshToken: data.refresh_token
      };
      setSession(sess);
      return { session: sess };
    }

    // Modo Local (IndexedDB)
    const existing = await idbTx('users', 'readonly', (s) => s.get(cleanEmail));
    if (existing) throw new Error('Já existe uma conta cadastrada com este e-mail neste dispositivo.');

    const { salt, hash } = await hashPassword(password);
    const user = {
      id: randomId('usr'),
      email: cleanEmail,
      name: cleanName,
      crm: cleanCrm,
      salt,
      passwordHash: hash,
      createdAt: new Date().toISOString()
    };
    await idbTx('users', 'readwrite', (s) => s.put(user));
    const sess = {
      mode: 'local',
      userId: user.id,
      email: user.email,
      name: user.name,
      crm: user.crm
    };
    setSession(sess);
    return { session: sess };
  }

  async function login({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) throw new Error('Preencha e-mail e senha.');

    const cfg = getCloudConfig();
    if (cfg.enabled) {
      const data = await sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: JSON.stringify({ email: cleanEmail, password })
      });
      const meta = (data.user && data.user.user_metadata) || {};
      const sess = {
        mode: 'cloud',
        userId: data.user.id,
        email: data.user.email,
        name: meta.full_name || cleanEmail.split('@')[0],
        crm: meta.crm || '',
        accessToken: data.access_token,
        refreshToken: data.refresh_token
      };
      setSession(sess);
      return { session: sess };
    }

    // Modo Local (IndexedDB)
    const user = await idbTx('users', 'readonly', (s) => s.get(cleanEmail));
    if (!user) throw new Error('Conta não encontrada neste dispositivo. Clique em "Criar Conta".');
    const check = await hashPassword(password, user.salt);
    if (check.hash !== user.passwordHash) throw new Error('Senha incorreta.');

    const sess = {
      mode: 'local',
      userId: user.id,
      email: user.email,
      name: user.name,
      crm: user.crm || ''
    };
    setSession(sess);
    return { session: sess };
  }

  async function logout() {
    const sess = getSession();
    if (sess && sess.mode === 'cloud') {
      try { await sbFetch('/auth/v1/logout', { method: 'POST' }); } catch (_) {}
    }
    clearSession();
  }

  /* ---------- CRUD de Casos (Isolado por userId) ---------- */
  async function listCases() {
    const sess = getSession();
    if (!sess) return [];

    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      const rows = await sbFetch(`/rest/v1/radref_cases?user_id=eq.${encodeURIComponent(sess.userId)}&order=updated_at.desc`, {
        method: 'GET'
      });
      return (rows || []).map(r => ({
        id: r.id,
        userId: r.user_id,
        title: r.title,
        modality: r.modality,
        sys: r.sys,
        diseaseName: r.disease_name || '',
        diseaseKey: normKey(r.disease_name || ''),
        findings: Array.isArray(r.findings) ? r.findings : [],
        notes: r.notes || '',
        images: Array.isArray(r.images) ? r.images : [],
        createdAt: r.created_at,
        updatedAt: r.updated_at
      }));
    }

    const all = await idbTx('cases', 'readonly', (s) => s.index('by_user').getAll(sess.userId));
    return (all || []).sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
  }

  async function saveCase(caseInput) {
    const sess = getSession();
    if (!sess) throw new Error('Faça login para salvar casos no seu arquivo.');

    const now = new Date().toISOString();
    const record = {
      id: caseInput.id || randomId('case'),
      userId: sess.userId,
      title: String(caseInput.title || '').trim(),
      modality: String(caseInput.modality || 'TC').trim(),
      sys: String(caseInput.sys || 'Geral').trim(),
      diseaseName: String(caseInput.diseaseName || '').trim(),
      diseaseKey: normKey(caseInput.diseaseName || ''),
      findings: Array.isArray(caseInput.findings) ? Array.from(new Set(caseInput.findings.filter(Boolean))) : [],
      notes: String(caseInput.notes || '').trim(),
      images: Array.isArray(caseInput.images) ? caseInput.images : [],
      createdAt: caseInput.createdAt || now,
      updatedAt: now
    };
    if (!record.title) throw new Error('Informe um título para o caso.');
    if (record.images.length === 0) throw new Error('Adicione pelo menos 1 imagem ao caso.');

    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      const payload = {
        id: record.id,
        user_id: sess.userId,
        title: record.title,
        modality: record.modality,
        sys: record.sys,
        disease_name: record.diseaseName,
        findings: record.findings,
        notes: record.notes,
        images: record.images,
        created_at: record.createdAt,
        updated_at: record.updatedAt
      };
      await sbFetch('/rest/v1/radref_cases?on_conflict=id', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(payload)
      });
      return record;
    }

    await idbTx('cases', 'readwrite', (s) => s.put(record));
    return record;
  }

  async function deleteCase(caseId) {
    const sess = getSession();
    if (!sess) throw new Error('Sessão não autenticada.');
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      await sbFetch(`/rest/v1/radref_cases?id=eq.${encodeURIComponent(caseId)}&user_id=eq.${encodeURIComponent(sess.userId)}`, {
        method: 'DELETE'
      });
      return true;
    }
    const existing = await idbTx('cases', 'readonly', (s) => s.get(caseId));
    if (existing && existing.userId !== sess.userId) {
      throw new Error('Sem permissão para excluir caso de outro usuário.');
    }
    await idbTx('cases', 'readwrite', (s) => s.delete(caseId));
    return true;
  }

  /* ---------- Backup & Restauração (.JSON portátil) ---------- */
  async function exportBackupJson() {
    const sess = getSession();
    if (!sess) throw new Error('Faça login para exportar seu arquivo.');
    const cases = await listCases();
    return JSON.stringify({
      app: 'RadRef',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      owner: { name: sess.name, email: sess.email, crm: sess.crm || '' },
      totalCases: cases.length,
      cases
    }, null, 2);
  }

  async function importBackupJson(jsonText) {
    const sess = getSession();
    if (!sess) throw new Error('Faça login antes de importar um backup.');
    let parsed;
    try { parsed = JSON.parse(jsonText); } catch (_) { throw new Error('Arquivo JSON inválido.'); }
    const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.cases) ? parsed.cases : null);
    if (!arr) throw new Error('Backup não contém uma lista válida de casos.');
    let imported = 0;
    for (const item of arr) {
      if (!item || !item.title || !Array.isArray(item.images) || item.images.length === 0) continue;
      await saveCase({
        id: item.id || randomId('case'),
        title: item.title,
        modality: item.modality || 'TC',
        sys: item.sys || 'Geral',
        diseaseName: item.diseaseName || '',
        findings: Array.isArray(item.findings) ? item.findings : [],
        notes: item.notes || '',
        images: item.images,
        createdAt: item.createdAt
      });
      imported++;
    }
    return imported;
  }

  const SUPABASE_SQL_SETUP = `-- Execute no SQL Editor do seu projeto Supabase (gratuito)
create table if not exists public.radref_cases (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  modality text not null default 'TC',
  sys text not null default 'Geral',
  disease_name text default '',
  findings jsonb default '[]'::jsonb,
  notes text default '',
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.radref_cases enable row level security;

create policy "Usuario gerencia apenas proprios casos"
  on public.radref_cases
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);`;

  window.RadRefStore = {
    getSession,
    getCloudConfig,
    saveCloudConfig,
    register,
    login,
    logout,
    listCases,
    saveCase,
    deleteCase,
    optimizeImageFile,
    exportBackupJson,
    importBackupJson,
    normKey,
    SUPABASE_SQL_SETUP
  };
})();
