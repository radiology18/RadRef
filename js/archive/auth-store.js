/* ==========================================================================
   RADREF — MOTOR DE AUTENTICAÇÃO & ARMAZENAMENTO HÍBRIDO (IndexedDB + Firebase)
   - Funciona 100% offline/estático (GitHub Pages) com IndexedDB + Web Crypto PBKDF2
   - Sincronização em nuvem nativa via Firebase Authentication + Cloud Firestore
     (funciona 100% no plano gratuito Spark sem cartão de crédito — cada imagem é
      salva em subcoleção dedicada para suportar múltiplas imagens por caso!)
   ========================================================================== */
(function initRadRefStore() {
  const DB_NAME = 'RadRefArchiveDB';
  const DB_VERSION = 1;
  const SESSION_KEY = 'radref_archive_session_v1';
  const CLOUD_CFG_KEY = 'radref_firebase_cfg_v1';

  // Configuração padrão em nuvem (Firebase Auth + Cloud Firestore do RadRef)
  const DEFAULT_FIREBASE_CFG = {
    enabled: true,
    apiKey: 'AIzaSyCMcboE0rcnAow8GxJ_b9gfuIU-dEo7kQA',
    projectId: 'radref-25fbf',
    authDomain: 'radref-25fbf.firebaseapp.com',
    appId: '1:153073770343:web:48cc8acdc95ace1ae599c2'
  };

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

  /* ---------- Configuração Firebase (Nuvem) ---------- */
  function getCloudConfig() {
    try {
      const raw = localStorage.getItem(CLOUD_CFG_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          enabled: Boolean(p.enabled && p.apiKey && p.projectId),
          apiKey: String(p.apiKey || '').trim(),
          projectId: String(p.projectId || '').trim(),
          authDomain: String(p.authDomain || (p.projectId ? `${p.projectId}.firebaseapp.com` : '')).trim()
        };
      }
    } catch (_) {}
    return {
      enabled: Boolean(DEFAULT_FIREBASE_CFG.enabled && DEFAULT_FIREBASE_CFG.apiKey && DEFAULT_FIREBASE_CFG.projectId),
      apiKey: DEFAULT_FIREBASE_CFG.apiKey,
      projectId: DEFAULT_FIREBASE_CFG.projectId,
      authDomain: DEFAULT_FIREBASE_CFG.authDomain || (DEFAULT_FIREBASE_CFG.projectId ? `${DEFAULT_FIREBASE_CFG.projectId}.firebaseapp.com` : '')
    };
  }

  function saveCloudConfig(cfg) {
    const pid = String(cfg.projectId || '').trim();
    const clean = {
      enabled: Boolean(cfg.enabled && cfg.apiKey && pid),
      apiKey: String(cfg.apiKey || '').trim(),
      projectId: pid,
      authDomain: String(cfg.authDomain || (pid ? `${pid}.firebaseapp.com` : '')).trim()
    };
    localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(clean));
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

  /* ---------- Otimização de Imagem (Canvas -> JPEG HD compactado para nuvem/local) ---------- */
  function optimizeImageFile(file, maxSide = 1400, quality = 0.82) {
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

          // Garante que cada imagem fique abaixo de ~550 KB para sincronizar rápido no Firestore
          let q = quality;
          let dataUrl = canvas.toDataURL('image/jpeg', q);
          while (dataUrl.length > 720000 && q > 0.45) {
            q -= 0.1;
            dataUrl = canvas.toDataURL('image/jpeg', q);
          }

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

  /* ---------- Helpers Firebase Auth & Cloud Firestore REST ---------- */
  function mapFirebaseError(code) {
    const map = {
      'EMAIL_EXISTS': 'Já existe uma conta cadastrada com este e-mail no Firebase.',
      'EMAIL_NOT_FOUND': 'Conta não encontrada. Clique em "Criar Conta".',
      'INVALID_PASSWORD': 'Senha incorreta.',
      'INVALID_LOGIN_CREDENTIALS': 'E-mail ou senha incorretos.',
      'USER_DISABLED': 'Esta conta foi desativada no Firebase.',
      'WEAK_PASSWORD : Password should be at least 6 characters': 'A senha deve ter no mínimo 6 caracteres.',
      'TOO_MANY_ATTEMPTS_TRY_LATER': 'Muitas tentativas. Aguarde alguns instantes e tente novamente.',
      'CONFIGURATION_NOT_FOUND': 'Ative o Firebase Authentication (E-mail/senha) no Firebase Console → Criação → Authentication.',
      'OPERATION_NOT_ALLOWED': 'Ative o provedor "E-mail/senha" em Authentication → Sign-in method no Firebase Console.'
    };
    return map[code] || code || 'Erro de comunicação com o Firebase.';
  }

  async function ensureFreshFirebaseToken() {
    const cfg = getCloudConfig();
    const sess = getSession();
    if (!cfg.enabled || !sess || sess.mode !== 'cloud') return null;

    const now = Date.now();
    if (sess.idToken && sess.expiresAt && now < sess.expiresAt - 60000) {
      return sess.idToken;
    }
    if (!sess.refreshToken) return sess.idToken || null;

    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(cfg.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(sess.refreshToken)}`
    });
    const data = await res.json();
    if (!res.ok) {
      clearSession();
      throw new Error('Sua sessão expirou. Faça login novamente.');
    }
    sess.idToken = data.id_token;
    sess.refreshToken = data.refresh_token || sess.refreshToken;
    sess.expiresAt = Date.now() + (parseInt(data.expires_in || '3600', 10) * 1000);
    setSession(sess);
    return sess.idToken;
  }

  function fsBaseUrl(cfg) {
    return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents`;
  }

  function toFsVal(v) {
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'string') return { stringValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(toFsVal) } };
    if (typeof v === 'object') {
      const fields = {};
      Object.keys(v).forEach(k => { fields[k] = toFsVal(v[k]); });
      return { mapValue: { fields } };
    }
    return { stringValue: String(v) };
  }

  function fromFsVal(fv) {
    if (!fv || typeof fv !== 'object') return null;
    if ('stringValue' in fv) return fv.stringValue;
    if ('integerValue' in fv) return parseInt(fv.integerValue, 10);
    if ('doubleValue' in fv) return parseFloat(fv.doubleValue);
    if ('booleanValue' in fv) return Boolean(fv.booleanValue);
    if ('nullValue' in fv) return null;
    if ('arrayValue' in fv) return (fv.arrayValue.values || []).map(fromFsVal);
    if ('mapValue' in fv) {
      const out = {};
      const f = fv.mapValue.fields || {};
      Object.keys(f).forEach(k => { out[k] = fromFsVal(f[k]); });
      return out;
    }
    return null;
  }

  function fromFsDoc(doc) {
    const out = {};
    const fields = doc.fields || {};
    Object.keys(fields).forEach(k => { out[k] = fromFsVal(fields[k]); });
    if (!out.id && doc.name) out.id = doc.name.split('/').pop();
    return out;
  }

  async function fsRequest(path, opts = {}) {
    const cfg = getCloudConfig();
    const token = await ensureFreshFirebaseToken();
    if (!token) throw new Error('Sessão Firebase inválida. Faça login novamente.');
    const headers = Object.assign({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }, opts.headers || {});
    const res = await fetch(`${fsBaseUrl(cfg)}${path}`, Object.assign({}, opts, { headers }));
    if (res.status === 404) return null;
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch (_) {}
    if (!res.ok) {
      const msg = json?.error?.message || `Erro Firestore HTTP ${res.status}`;
      if (/PERMISSION_DENIED/i.test(msg)) {
        throw new Error('Permissão negada no Firestore. Verifique se publicou as Regras de Segurança no Firebase Console.');
      }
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
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${encodeURIComponent(cfg.apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password, returnSecureToken: true })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(mapFirebaseError(data?.error?.message));

      // Atualiza displayName no Auth
      try {
        await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${encodeURIComponent(cfg.apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: data.idToken, displayName: cleanName, returnSecureToken: false })
        });
      } catch (_) {}

      const sess = {
        mode: 'cloud',
        provider: 'firebase',
        userId: data.localId,
        email: data.email,
        name: cleanName,
        crm: cleanCrm,
        idToken: data.idToken,
        refreshToken: data.refreshToken,
        expiresAt: Date.now() + (parseInt(data.expiresIn || '3600', 10) * 1000)
      };
      setSession(sess);

      // Salva perfil do médico no Firestore (users/{uid})
      try {
        await fsRequest(`/users/${encodeURIComponent(sess.userId)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            fields: {
              name: toFsVal(cleanName),
              email: toFsVal(cleanEmail),
              crm: toFsVal(cleanCrm),
              createdAt: toFsVal(new Date().toISOString())
            }
          })
        });
      } catch (_) {}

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
      provider: 'indexeddb',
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
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(cfg.apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password, returnSecureToken: true })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(mapFirebaseError(data?.error?.message));

      const sess = {
        mode: 'cloud',
        provider: 'firebase',
        userId: data.localId,
        email: data.email,
        name: data.displayName || cleanEmail.split('@')[0],
        crm: '',
        idToken: data.idToken,
        refreshToken: data.refreshToken,
        expiresAt: Date.now() + (parseInt(data.expiresIn || '3600', 10) * 1000)
      };
      setSession(sess);

      // Carrega CRM/nome salvo no documento de perfil
      try {
        const profDoc = await fsRequest(`/users/${encodeURIComponent(sess.userId)}`, { method: 'GET' });
        if (profDoc) {
          const p = fromFsDoc(profDoc);
          if (p.name) sess.name = p.name;
          if (p.crm) sess.crm = p.crm;
          setSession(sess);
        }
      } catch (_) {}

      return { session: sess };
    }

    // Modo Local (IndexedDB)
    const user = await idbTx('users', 'readonly', (s) => s.get(cleanEmail));
    if (!user) throw new Error('Conta não encontrada neste dispositivo. Clique em "Criar Conta".');
    const check = await hashPassword(password, user.salt);
    if (check.hash !== user.passwordHash) throw new Error('Senha incorreta.');

    const sess = {
      mode: 'local',
      provider: 'indexeddb',
      userId: user.id,
      email: user.email,
      name: user.name,
      crm: user.crm || ''
    };
    setSession(sess);
    return { session: sess };
  }

  async function logout() {
    clearSession();
  }

  /* ---------- CRUD de Casos (Isolado por userId) ---------- */
  async function listCases() {
    const sess = getSession();
    if (!sess) return [];

    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      const base = `/users/${encodeURIComponent(sess.userId)}/cases`;
      const resp = await fsRequest(`${base}?pageSize=100`, { method: 'GET' });
      const docs = (resp && resp.documents) || [];
      const cases = await Promise.all(docs.map(async (doc) => {
        const c = fromFsDoc(doc);
        // Carrega subcoleção de imagens (permite múltiplas imagens HD por caso sem limite de 1 MiB)
        let images = Array.isArray(c.images) ? c.images : [];
        try {
          const imgResp = await fsRequest(`${base}/${encodeURIComponent(c.id)}/images?pageSize=30`, { method: 'GET' });
          const imgDocs = (imgResp && imgResp.documents) || [];
          if (imgDocs.length > 0) {
            images = imgDocs
              .map(fromFsDoc)
              .sort((a, b) => (a.order || 0) - (b.order || 0));
          }
        } catch (_) {}
        return {
          id: c.id,
          userId: sess.userId,
          title: c.title || '',
          modality: c.modality || 'TC',
          sys: c.sys || 'Geral',
          folder: c.folder || 'Geral',
          diseaseName: c.diseaseName || '',
          diseaseKey: normKey(c.diseaseName || ''),
          findings: Array.isArray(c.findings) ? c.findings : [],
          notes: c.notes || '',
          images,
          createdAt: c.createdAt || '',
          updatedAt: c.updatedAt || ''
        };
      }));
      return cases.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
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
      folder: String(caseInput.folder || 'Geral').trim() || 'Geral',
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
      const casePath = `/users/${encodeURIComponent(sess.userId)}/cases/${encodeURIComponent(record.id)}`;
      // 1. Grava metadados do caso
      await fsRequest(casePath, {
        method: 'PATCH',
        body: JSON.stringify({
          fields: {
            id: toFsVal(record.id),
            title: toFsVal(record.title),
            modality: toFsVal(record.modality),
            sys: toFsVal(record.sys),
            folder: toFsVal(record.folder),
            diseaseName: toFsVal(record.diseaseName),
            diseaseKey: toFsVal(record.diseaseKey),
            findings: toFsVal(record.findings),
            notes: toFsVal(record.notes),
            imageCount: toFsVal(record.images.length),
            createdAt: toFsVal(record.createdAt),
            updatedAt: toFsVal(record.updatedAt)
          }
        })
      });

      // 2. Sincroniza subcoleção de imagens (remove imagens deletadas na edição + grava atuais)
      const existingImgsResp = await fsRequest(`${casePath}/images?pageSize=30`, { method: 'GET' });
      const existingIds = ((existingImgsResp && existingImgsResp.documents) || []).map(d => d.name.split('/').pop());
      const keepIds = new Set(record.images.map(im => im.id));
      for (const oldId of existingIds) {
        if (!keepIds.has(oldId)) {
          await fsRequest(`${casePath}/images/${encodeURIComponent(oldId)}`, { method: 'DELETE' });
        }
      }
      for (let i = 0; i < record.images.length; i++) {
        const im = record.images[i];
        const imgId = im.id || randomId('img');
        im.id = imgId;
        await fsRequest(`${casePath}/images/${encodeURIComponent(imgId)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            fields: {
              id: toFsVal(imgId),
              order: toFsVal(i),
              name: toFsVal(im.name || 'imagem.jpg'),
              mime: toFsVal(im.mime || 'image/jpeg'),
              width: toFsVal(im.width || 0),
              height: toFsVal(im.height || 0),
              caption: toFsVal(im.caption || ''),
              dataUrl: toFsVal(im.dataUrl || '')
            }
          })
        });
      }
      return record;
    }

    await idbTx('cases', 'readwrite', (s) => s.put(record));
    return record;
  }

  async function deleteCase(caseId) {
    const sess = getSession();
    if (!sess) throw new Error('Sessão não autenticada.');
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      const casePath = `/users/${encodeURIComponent(sess.userId)}/cases/${encodeURIComponent(caseId)}`;
      const imgResp = await fsRequest(`${casePath}/images?pageSize=30`, { method: 'GET' });
      for (const d of ((imgResp && imgResp.documents) || [])) {
        const imgId = d.name.split('/').pop();
        await fsRequest(`${casePath}/images/${encodeURIComponent(imgId)}`, { method: 'DELETE' });
      }
      await fsRequest(casePath, { method: 'DELETE' });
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
        folder: item.folder || 'Geral',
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

  /* ---------- Favoritos Sincronizados por Conta (Firebase Firestore + Local) ---------- */
  const LOCAL_FAV_KEY = 'radref_favorites_v2';

  function readLocalFavs(key = LOCAL_FAV_KEY) {
    try {
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  function writeLocalFavs(items, key = LOCAL_FAV_KEY) {
    try { localStorage.setItem(key, JSON.stringify(items || [])); } catch (_) {}
  }

  async function loadFavorites() {
    const sess = getSession();
    if (!sess) {
      return { items: readLocalFavs(LOCAL_FAV_KEY), synced: false };
    }
    const userLocalKey = `radref_favorites_user_${sess.userId}`;
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        const doc = await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/favorites`, { method: 'GET' });
        if (doc) {
          const parsed = fromFsDoc(doc);
          const items = Array.isArray(parsed.items) ? parsed.items : [];
          writeLocalFavs(items, userLocalKey);
          return { items, synced: true };
        }
        // Primeira vez nesta conta: se houver favoritos locais anônimos, migra automaticamente para a nuvem
        const guest = readLocalFavs(LOCAL_FAV_KEY);
        if (guest.length > 0) {
          await saveFavorites(guest);
          return { items: guest, synced: true };
        }
        return { items: [], synced: true };
      } catch (err) {
        console.warn('[RadRefStore] erro ao carregar favoritos da nuvem:', err);
        return { items: readLocalFavs(userLocalKey), synced: false };
      }
    }
    return { items: readLocalFavs(userLocalKey), synced: false };
  }

  async function saveFavorites(items) {
    const clean = Array.isArray(items) ? items.map(f => ({
      key: String(f.key || ''),
      title: String(f.title || ''),
      secId: String(f.secId || ''),
      secName: String(f.secName || ''),
      addedAt: f.addedAt || new Date().toISOString()
    })).filter(f => f.key && f.title) : [];

    const sess = getSession();
    if (!sess) {
      writeLocalFavs(clean, LOCAL_FAV_KEY);
      return { items: clean, synced: false };
    }
    const userLocalKey = `radref_favorites_user_${sess.userId}`;
    writeLocalFavs(clean, userLocalKey);

    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/favorites`, {
        method: 'PATCH',
        body: JSON.stringify({
          fields: {
            items: toFsVal(clean),
            updatedAt: toFsVal(new Date().toISOString())
          }
        })
      });
      return { items: clean, synced: true };
    }
    return { items: clean, synced: false };
  }

  /* ---------- Recentes Sincronizados por Conta (Firebase Firestore + Local) ---------- */
  const LOCAL_REC_KEY = 'radref_recents_v2';

  async function loadRecents() {
    const sess = getSession();
    if (!sess) return { items: readLocalFavs(LOCAL_REC_KEY), synced: false };
    const userKey = `radref_recents_user_${sess.userId}`;
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        const doc = await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/recents`, { method: 'GET' });
        if (doc) {
          const parsed = fromFsDoc(doc);
          const items = Array.isArray(parsed.items) ? parsed.items : [];
          writeLocalFavs(items, userKey);
          writeLocalFavs(items, LOCAL_REC_KEY);
          return { items, synced: true };
        }
        const guest = readLocalFavs(LOCAL_REC_KEY);
        if (guest.length > 0) {
          await saveRecents(guest);
          return { items: guest, synced: true };
        }
        return { items: [], synced: true };
      } catch (_) {
        return { items: readLocalFavs(userKey), synced: false };
      }
    }
    return { items: readLocalFavs(userKey), synced: false };
  }

  async function saveRecents(items) {
    const clean = Array.isArray(items) ? items.slice(0, 10).map(r => ({
      key: String(r.key || ''),
      title: String(r.title || ''),
      secId: String(r.secId || ''),
      secName: String(r.secName || '')
    })).filter(r => r.key && r.title) : [];

    writeLocalFavs(clean, LOCAL_REC_KEY);
    const sess = getSession();
    if (!sess) return { items: clean, synced: false };
    writeLocalFavs(clean, `radref_recents_user_${sess.userId}`);

    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/recents`, {
          method: 'PATCH',
          body: JSON.stringify({
            fields: {
              items: toFsVal(clean),
              updatedAt: toFsVal(new Date().toISOString())
            }
          })
        });
        return { items: clean, synced: true };
      } catch (_) {}
    }
    return { items: clean, synced: false };
  }

  /* ---------- Máscaras de Laudo Personalizadas (Firebase Firestore + Local) ---------- */
  const LOCAL_TPL_KEY = 'radref_custom_templates_v1';

  async function listCustomTemplates() {
    const sess = getSession();
    if (!sess) return readLocalFavs(LOCAL_TPL_KEY);
    const userKey = `radref_templates_user_${sess.userId}`;
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        const resp = await fsRequest(`/users/${encodeURIComponent(sess.userId)}/templates?pageSize=100`, { method: 'GET' });
        const docs = (resp && resp.documents) || [];
        const items = docs.map(fromFsDoc).map(t => ({
          id: t.id,
          title: t.title || '',
          modality: t.modality || 'TC',
          sys: t.sys || 'Geral',
          category: t.category || 'Máscara Completa',
          body: t.body || '',
          updatedAt: t.updatedAt || ''
        })).sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
        writeLocalFavs(items, userKey);
        return items;
      } catch (err) {
        console.warn('[RadRefStore] erro ao carregar máscaras:', err);
        return readLocalFavs(userKey);
      }
    }
    return readLocalFavs(userKey);
  }

  async function saveCustomTemplate(tplInput) {
    const now = new Date().toISOString();
    const rec = {
      id: tplInput.id || randomId('tpl'),
      title: String(tplInput.title || '').trim(),
      modality: String(tplInput.modality || 'TC').trim(),
      sys: String(tplInput.sys || 'Geral').trim(),
      category: String(tplInput.category || 'Máscara Completa').trim(),
      body: String(tplInput.body || '').trim(),
      updatedAt: now
    };
    if (!rec.title || !rec.body) throw new Error('Preencha o título e o texto da máscara/frase.');

    const sess = getSession();
    const key = sess ? `radref_templates_user_${sess.userId}` : LOCAL_TPL_KEY;
    const cur = readLocalFavs(key).filter(x => x.id !== rec.id);
    cur.unshift(rec);
    writeLocalFavs(cur, key);

    if (sess && sess.mode === 'cloud' && getCloudConfig().enabled) {
      await fsRequest(`/users/${encodeURIComponent(sess.userId)}/templates/${encodeURIComponent(rec.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({
          fields: {
            id: toFsVal(rec.id),
            title: toFsVal(rec.title),
            modality: toFsVal(rec.modality),
            sys: toFsVal(rec.sys),
            category: toFsVal(rec.category),
            body: toFsVal(rec.body),
            updatedAt: toFsVal(rec.updatedAt)
          }
        })
      });
    }
    return rec;
  }

  async function deleteCustomTemplate(tplId) {
    const sess = getSession();
    const key = sess ? `radref_templates_user_${sess.userId}` : LOCAL_TPL_KEY;
    writeLocalFavs(readLocalFavs(key).filter(x => x.id !== tplId), key);
    if (sess && sess.mode === 'cloud' && getCloudConfig().enabled) {
      await fsRequest(`/users/${encodeURIComponent(sess.userId)}/templates/${encodeURIComponent(tplId)}`, {
        method: 'DELETE'
      });
    }
    return true;
  }

  /* ---------- Repetição Espaçada / Modo Estudo SRS (Firestore + Local) ---------- */
  const LOCAL_SRS_KEY = 'radref_study_srs_v1';

  function defaultSrsState() {
    return {
      cards: {},
      stats: {
        totalReviews: 0,
        totalHits: 0,
        streakDays: 0,
        lastStudyDate: '',
        dailyReviewed: 0,
        examDate: '',
        dailyGoal: 20
      }
    };
  }

  function sanitizeSrsState(raw) {
    const base = defaultSrsState();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.cards && typeof raw.cards === 'object') {
      Object.keys(raw.cards).forEach((k) => {
        const c = raw.cards[k];
        if (!c || typeof c !== 'object') return;
        base.cards[k] = {
          reps: Math.max(0, Number(c.reps) || 0),
          intervalDays: Math.max(0, Number(c.intervalDays) || 0),
          ease: Math.min(3.0, Math.max(1.3, Number(c.ease) || 2.5)),
          dueAt: String(c.dueAt || ''),
          lastReviewAt: String(c.lastReviewAt || ''),
          lapses: Math.max(0, Number(c.lapses) || 0),
          totalReviews: Math.max(0, Number(c.totalReviews) || 0),
          hits: Math.max(0, Number(c.hits) || 0)
        };
      });
    }
    if (raw.stats && typeof raw.stats === 'object') {
      base.stats = {
        totalReviews: Math.max(0, Number(raw.stats.totalReviews) || 0),
        totalHits: Math.max(0, Number(raw.stats.totalHits) || 0),
        streakDays: Math.max(0, Number(raw.stats.streakDays) || 0),
        lastStudyDate: String(raw.stats.lastStudyDate || ''),
        dailyReviewed: Math.max(0, Number(raw.stats.dailyReviewed) || 0),
        examDate: String(raw.stats.examDate || ''),
        dailyGoal: [10, 20, 30, 50].includes(Number(raw.stats.dailyGoal)) ? Number(raw.stats.dailyGoal) : 20
      };
    }
    return base;
  }

  function readLocalSrs(key = LOCAL_SRS_KEY) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? sanitizeSrsState(JSON.parse(raw)) : defaultSrsState();
    } catch (_) {
      return defaultSrsState();
    }
  }

  function writeLocalSrs(state, key = LOCAL_SRS_KEY) {
    try { localStorage.setItem(key, JSON.stringify(sanitizeSrsState(state))); } catch (_) {}
  }

  async function loadStudySrs() {
    const sess = getSession();
    if (!sess) {
      return { state: readLocalSrs(LOCAL_SRS_KEY), synced: false };
    }
    const userKey = `radref_study_srs_user_${sess.userId}`;
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        const doc = await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/study_srs`, { method: 'GET' });
        if (doc) {
          const parsed = fromFsDoc(doc);
          let stateObj = null;
          if (typeof parsed.payload === 'string' && parsed.payload) {
            try { stateObj = JSON.parse(parsed.payload); } catch (_) {}
          } else if (parsed.cards || parsed.stats) {
            stateObj = parsed;
          }
          const clean = sanitizeSrsState(stateObj);
          writeLocalSrs(clean, userKey);
          return { state: clean, synced: true };
        }
        const guest = readLocalSrs(LOCAL_SRS_KEY);
        if (Object.keys(guest.cards).length > 0 || guest.stats.totalReviews > 0) {
          await saveStudySrs(guest);
          return { state: guest, synced: true };
        }
        return { state: readLocalSrs(userKey), synced: true };
      } catch (err) {
        console.warn('[RadRefStore] erro ao carregar SRS da nuvem:', err);
        return { state: readLocalSrs(userKey), synced: false };
      }
    }
    return { state: readLocalSrs(userKey), synced: false };
  }

  async function saveStudySrs(state) {
    const clean = sanitizeSrsState(state);
    const sess = getSession();
    if (!sess) {
      writeLocalSrs(clean, LOCAL_SRS_KEY);
      return { state: clean, synced: false };
    }
    const userKey = `radref_study_srs_user_${sess.userId}`;
    writeLocalSrs(clean, userKey);
    if (sess.mode === 'cloud' && getCloudConfig().enabled) {
      try {
        await fsRequest(`/users/${encodeURIComponent(sess.userId)}/prefs/study_srs`, {
          method: 'PATCH',
          body: JSON.stringify({
            fields: {
              payload: toFsVal(JSON.stringify(clean)),
              updatedAt: toFsVal(new Date().toISOString())
            }
          })
        });
        return { state: clean, synced: true };
      } catch (err) {
        console.warn('[RadRefStore] erro ao salvar SRS na nuvem:', err);
        return { state: clean, synced: false };
      }
    }
    return { state: clean, synced: false };
  }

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
    loadFavorites,
    saveFavorites,
    loadRecents,
    saveRecents,
    listCustomTemplates,
    saveCustomTemplate,
    deleteCustomTemplate,
    loadStudySrs,
    saveStudySrs,
    optimizeImageFile,
    exportBackupJson,
    importBackupJson,
    normKey
  };
})();
