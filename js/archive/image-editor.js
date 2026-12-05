/* ==========================================================================
   RADREF — EDITOR PACS DE ANONIMIZAÇÃO & MARCAÇÃO RÁPIDA (LGPD)
   Ferramentas: Tarja Preta, Recorte (Crop), Seta, Círculo, Desfazer e Restaurar
   Suporta Mouse e Toque (desktop & mobile) direto em <canvas> HD.
   ========================================================================== */
(function initRadRefImgEditor() {
  let state = {
    open: false,
    tool: 'redact', // 'redact' | 'crop' | 'arrow' | 'circle'
    color: '#ef4444',
    origDataUrl: '',
    history: [], // stack of { dataUrl, w, h }
    baseImg: null,
    dragging: false,
    sx: 0, sy: 0, ex: 0, ey: 0,
    onSave: null
  };

  function ensureModal() {
    if (document.getElementById('radrefImgEditorModal')) return;
    const m = document.createElement('div');
    m.id = 'radrefImgEditorModal';
    m.className = 'arch-lb-backdrop';
    m.innerHTML = `
      <div class="arch-ed-shell" role="dialog" aria-modal="true" aria-label="Editor de Anonimização e Marcação">
        <div class="arch-ed-top">
          <div class="arch-ed-title">
            <strong>⬛ Anonimizar &amp; Marcar Imagem</strong>
            <span class="arch-ed-hint" id="edToolHint">Arraste sobre nome/prontuário do paciente para aplicar tarja preta</span>
          </div>
          <button type="button" class="pacs-ctrl-btn pacs-lb-close" onclick="window.RadRefImgEditor.close()">✕ Cancelar</button>
        </div>

        <div class="arch-ed-toolbar">
          <div class="arch-ed-group">
            <button type="button" class="ed-tool-btn active" data-tool="redact" onclick="window.RadRefImgEditor.setTool('redact')">⬛ Tarja Preta</button>
            <button type="button" class="ed-tool-btn" data-tool="crop" onclick="window.RadRefImgEditor.setTool('crop')">✂️ Recortar</button>
            <button type="button" class="ed-tool-btn" data-tool="arrow" onclick="window.RadRefImgEditor.setTool('arrow')">↗ Seta</button>
            <button type="button" class="ed-tool-btn" data-tool="circle" onclick="window.RadRefImgEditor.setTool('circle')">⭕ Círculo</button>
          </div>
          <div class="arch-ed-group">
            <span class="ed-lbl">Cor:</span>
            <button type="button" class="ed-color-dot active" data-color="#ef4444" style="background:#ef4444;" onclick="window.RadRefImgEditor.setColor('#ef4444')" title="Vermelho"></button>
            <button type="button" class="ed-color-dot" data-color="#facc15" style="background:#facc15;" onclick="window.RadRefImgEditor.setColor('#facc15')" title="Amarelo"></button>
            <button type="button" class="ed-color-dot" data-color="#38bdf8" style="background:#38bdf8;" onclick="window.RadRefImgEditor.setColor('#38bdf8')" title="Ciano"></button>
            <button type="button" class="ed-color-dot" data-color="#10b981" style="background:#10b981;" onclick="window.RadRefImgEditor.setColor('#10b981')" title="Verde"></button>
          </div>
          <div class="arch-ed-group">
            <button type="button" class="ed-tool-btn" onclick="window.RadRefImgEditor.undo()">↩ Desfazer</button>
            <button type="button" class="ed-tool-btn" onclick="window.RadRefImgEditor.reset()">↺ Original</button>
            <button type="button" class="arch-btn-primary" onclick="window.RadRefImgEditor.apply()">✓ Aplicar Imagem</button>
          </div>
        </div>

        <div class="arch-ed-stage">
          <canvas id="radrefEdCanvas"></canvas>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    bindCanvasEvents();
  }

  function getCanvasCoords(ev) {
    const cv = document.getElementById('radrefEdCanvas');
    const rect = cv.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return {
      x: Math.max(0, Math.min(cv.width, (clientX - rect.left) * (cv.width / rect.width))),
      y: Math.max(0, Math.min(cv.height, (clientY - rect.top) * (cv.height / rect.height)))
    };
  }

  function bindCanvasEvents() {
    const cv = document.getElementById('radrefEdCanvas');
    if (!cv) return;

    const onStart = (ev) => {
      if (!state.open || !state.baseImg) return;
      ev.preventDefault();
      const p = getCanvasCoords(ev);
      state.dragging = true;
      state.sx = p.x; state.sy = p.y;
      state.ex = p.x; state.ey = p.y;
    };

    const onMove = (ev) => {
      if (!state.dragging) return;
      ev.preventDefault();
      const p = getCanvasCoords(ev);
      state.ex = p.x; state.ey = p.y;
      redraw(true);
    };

    const onEnd = (ev) => {
      if (!state.dragging) return;
      ev.preventDefault();
      state.dragging = false;
      commitStroke();
    };

    cv.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    cv.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);
  }

  function loadToCanvas(dataUrl, pushHistory = false) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.getElementById('radrefEdCanvas');
        cv.width = img.naturalWidth || img.width;
        cv.height = img.naturalHeight || img.height;
        state.baseImg = img;
        if (pushHistory) {
          state.history.push({ dataUrl, w: cv.width, h: cv.height });
          if (state.history.length > 20) state.history.shift();
        }
        redraw(false);
        resolve();
      };
      img.src = dataUrl;
    });
  }

  function drawShape(ctx, tool, sx, sy, ex, ey, isPreview) {
    const minX = Math.min(sx, ex), minY = Math.min(sy, ey);
    const w = Math.abs(ex - sx), h = Math.abs(ey - sy);
    const lw = Math.max(3, Math.round(Math.max(ctx.canvas.width, ctx.canvas.height) * 0.0055));

    ctx.save();
    if (tool === 'redact') {
      ctx.fillStyle = '#000000';
      ctx.fillRect(minX, minY, w, h);
      if (isPreview) {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = Math.max(2, lw * 0.6);
        ctx.setLineDash([8, 5]);
        ctx.strokeRect(minX, minY, w, h);
      }
    } else if (tool === 'crop') {
      if (isPreview) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.52)';
        ctx.fillRect(0, 0, ctx.canvas.width, minY);
        ctx.fillRect(0, minY + h, ctx.canvas.width, ctx.canvas.height - (minY + h));
        ctx.fillRect(0, minY, minX, h);
        ctx.fillRect(minX + w, minY, ctx.canvas.width - (minX + w), h);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = Math.max(2, lw * 0.65);
        ctx.setLineDash([8, 4]);
        ctx.strokeRect(minX, minY, w, h);
      }
    } else if (tool === 'circle') {
      ctx.strokeStyle = state.color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.ellipse(minX + w / 2, minY + h / 2, Math.max(2, w / 2), Math.max(2, h / 2), 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (tool === 'arrow') {
      const ang = Math.atan2(ey - sy, ex - sx);
      const headLen = Math.max(14, lw * 4.5);
      ctx.strokeStyle = state.color;
      ctx.fillStyle = state.color;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - headLen * Math.cos(ang - Math.PI / 6), ey - headLen * Math.sin(ang - Math.PI / 6));
      ctx.lineTo(ex - headLen * Math.cos(ang + Math.PI / 6), ey - headLen * Math.sin(ang + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function redraw(withPreview) {
    const cv = document.getElementById('radrefEdCanvas');
    if (!cv || !state.baseImg) return;
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(state.baseImg, 0, 0, cv.width, cv.height);
    if (withPreview) {
      drawShape(ctx, state.tool, state.sx, state.sy, state.ex, state.ey, true);
    }
  }

  function commitStroke() {
    const cv = document.getElementById('radrefEdCanvas');
    if (!cv || !state.baseImg) return;
    const dist = Math.hypot(state.ex - state.sx, state.ey - state.sy);
    if (dist < 8) { redraw(false); return; }

    if (state.tool === 'crop') {
      const minX = Math.round(Math.min(state.sx, state.ex));
      const minY = Math.round(Math.min(state.sy, state.ey));
      const w = Math.round(Math.abs(state.ex - state.sx));
      const h = Math.round(Math.abs(state.ey - state.sy));
      if (w < 24 || h < 24) { redraw(false); return; }
      const tmp = document.createElement('canvas');
      tmp.width = w; tmp.height = h;
      tmp.getContext('2d').drawImage(state.baseImg, minX, minY, w, h, 0, 0, w, h);
      const nextUrl = tmp.toDataURL('image/jpeg', 0.9);
      loadToCanvas(nextUrl, true);
      return;
    }

    const ctx = cv.getContext('2d');
    ctx.drawImage(state.baseImg, 0, 0, cv.width, cv.height);
    drawShape(ctx, state.tool, state.sx, state.sy, state.ex, state.ey, false);
    const nextUrl = cv.toDataURL('image/jpeg', 0.9);
    loadToCanvas(nextUrl, true);
  }

  function setTool(tool) {
    state.tool = tool;
    document.querySelectorAll('.ed-tool-btn[data-tool]').forEach(b => {
      b.classList.toggle('active', b.dataset.tool === tool);
    });
    const hints = {
      redact: 'Arraste um retângulo sobre nome/prontuário para aplicar tarja preta (LGPD)',
      crop: 'Arraste a área que deseja manter para recortar a imagem',
      arrow: 'Clique e arraste da origem até o achado para desenhar uma seta',
      circle: 'Clique e arraste ao redor da lesão para desenhar um círculo'
    };
    const h = document.getElementById('edToolHint');
    if (h) h.textContent = hints[tool] || '';
  }

  function setColor(col) {
    state.color = col;
    document.querySelectorAll('.ed-color-dot').forEach(d => {
      d.classList.toggle('active', d.dataset.color === col);
    });
  }

  function undo() {
    if (state.history.length <= 1) return;
    state.history.pop();
    const prev = state.history[state.history.length - 1];
    loadToCanvas(prev.dataUrl, false);
  }

  function reset() {
    if (!state.origDataUrl) return;
    state.history = [];
    loadToCanvas(state.origDataUrl, true);
  }

  function open(imgObj, onSave) {
    ensureModal();
    state.open = true;
    state.origDataUrl = imgObj.dataUrl;
    state.history = [];
    state.onSave = onSave;
    setTool('redact');
    document.getElementById('radrefImgEditorModal').classList.add('open');
    loadToCanvas(imgObj.dataUrl, true);
  }

  function close() {
    state.open = false;
    state.dragging = false;
    document.getElementById('radrefImgEditorModal')?.classList.remove('open');
  }

  function apply() {
    const cv = document.getElementById('radrefEdCanvas');
    if (!cv || !state.onSave) { close(); return; }
    let q = 0.85;
    let outUrl = cv.toDataURL('image/jpeg', q);
    while (outUrl.length > 720000 && q > 0.45) {
      q -= 0.1;
      outUrl = cv.toDataURL('image/jpeg', q);
    }
    state.onSave({ dataUrl: outUrl, width: cv.width, height: cv.height });
    close();
  }

  window.RadRefImgEditor = { open, close, setTool, setColor, undo, reset, apply };
})();
