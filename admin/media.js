/* OdontoFlow — armazenamento de imagens do prontuário (demonstração)
   Na demonstração, as imagens ficam no IndexedDB deste navegador.
   Na versão de produção, este módulo é trocado pelo Supabase Storage (bucket privado,
   isolado por clínica, com links assinados que expiram). */
window.OFMedia = (function () {
  'use strict';
  var DB = 'of_media', ST = 'items', db = null, cache = [], urls = {};
  var MAX_SIDE = 2400, MAX_BYTES = 25 * 1024 * 1024;

  var TIPOS = {
    intraoral: { nome: 'Foto intraoral', clin: true, foto: true },
    extraoral: { nome: 'Foto do rosto / sorriso', clin: true, foto: true },
    periapical: { nome: 'Radiografia periapical', clin: true, rx: true },
    interprox: { nome: 'Radiografia interproximal', clin: true, rx: true },
    panoramica: { nome: 'Radiografia panorâmica', clin: true, rx: true },
    tomografia: { nome: 'Tomografia (corte)', clin: true, rx: true },
    doc_id: { nome: 'Documento de identidade', doc: true },
    doc_conv: { nome: 'Carteirinha do convênio', doc: true },
    doc_outro: { nome: 'Outro documento', doc: true }
  };
  var ETAPAS = { antes: 'Antes', durante: 'Durante', depois: 'Depois', acomp: 'Acompanhamento', '': 'Sem etapa' };

  var uid = function () { return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  var open = function () {
    return new Promise(function (res, rej) {
      if (!('indexedDB' in window)) { rej(new Error('Sem IndexedDB')); return; }
      var r = indexedDB.open(DB, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore(ST, { keyPath: 'id' }); };
      r.onsuccess = function () { db = r.result; res(db); };
      r.onerror = function () { rej(r.error); };
    });
  };
  var tx = function (mode) { return db.transaction(ST, mode).objectStore(ST); };
  var put = function (rec) {
    return new Promise(function (res, rej) {
      if (!db) { res(rec); return; }
      var q = tx('readwrite').put(rec); q.onsuccess = function () { res(rec); }; q.onerror = function () { rej(q.error); };
    });
  };
  var all = function () {
    return new Promise(function (res) {
      if (!db) { res([]); return; }
      var q = tx('readonly').getAll(); q.onsuccess = function () { res(q.result || []); }; q.onerror = function () { res([]); };
    });
  };
  var urlOf = function (rec) {
    if (rec.src) return rec.src;
    if (!urls[rec.id] && rec.blob) urls[rec.id] = URL.createObjectURL(rec.blob);
    return urls[rec.id] || '';
  };

  /* exemplos de demonstração (não podem ser arquivados) */
  var dmy = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  var SEEDS = [
    { id: 'seed-1', pid: 1, tipo: 'intraoral', data: dmy(-120), dentes: '13 a 23', etapa: 'antes', nota: 'Foto de demonstração (Yvul, Wikimedia Commons, CC BY-SA 4.0)', src: '../assets/antes.jpg', by: 'Dra. Hemanuelly Brito', mime: 'image/jpeg', w: 1280, h: 494, exemplo: true },
    { id: 'seed-2', pid: 1, tipo: 'intraoral', data: dmy(-21), dentes: '13 a 23', etapa: 'depois', nota: 'Foto de demonstração (Yvul, Wikimedia Commons, CC BY-SA 4.0)', src: '../assets/depois.jpg', by: 'Dra. Hemanuelly Brito', mime: 'image/jpeg', w: 1280, h: 494, exemplo: true }
  ];

  var ready = function () {
    return open().then(all).catch(function () { return []; }).then(function (items) {
      cache = SEEDS.concat(items);
      return cache;
    });
  };

  /* lê, reduz e regrava a imagem em JPEG: isso também remove dados ocultos (EXIF, GPS) */
  var loadImg = function (file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { res({ im: im, u: u }); };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error('Não foi possível ler esta imagem.')); };
      im.src = u;
    });
  };
  var process = function (file, opts) {
    opts = opts || {};
    if (file.size > MAX_BYTES) return Promise.reject(new Error(file.name + ': maior que 25 MB.'));
    if (/heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name)) return Promise.reject(new Error(file.name + ': formato HEIC do iPhone. Envie em JPG (Ajustes › Câmera › Formatos › Mais compatível).'));
    if (file.type === 'application/pdf') return Promise.resolve({ blob: file, mime: 'application/pdf', w: 0, h: 0, size: file.size });
    if (!/^image\/(jpeg|png|webp|gif|bmp)$/.test(file.type)) return Promise.reject(new Error(file.name + ': formato não aceito. Use JPG, PNG, WEBP ou PDF.'));
    return loadImg(file).then(function (o) {
      var im = o.im, w = im.naturalWidth, h = im.naturalHeight, side = opts.square ? 512 : MAX_SIDE;
      var c = document.createElement('canvas'), sx = 0, sy = 0, sw = w, sh = h;
      if (opts.square) { var m = Math.min(w, h); sx = (w - m) / 2; sy = (h - m) / 2; sw = sh = m; c.width = c.height = Math.min(side, m); }
      else { var k = Math.min(1, side / Math.max(w, h)); c.width = Math.round(w * k); c.height = Math.round(h * k); }
      var g = c.getContext('2d');
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height);
      URL.revokeObjectURL(o.u);
      return new Promise(function (res) {
        c.toBlob(function (b) { res({ blob: b, mime: 'image/jpeg', w: c.width, h: c.height, size: b.size, orig: file.size }); }, 'image/jpeg', .86);
      });
    });
  };

  var add = function (pid, file, meta) {
    return process(file).then(function (p) {
      var rec = {
        id: uid(), pid: pid, tipo: meta.tipo, data: meta.data, dentes: meta.dentes || '', etapa: meta.etapa || '',
        nota: meta.nota || '', mkt: !!meta.mkt, by: meta.by, blob: p.blob, mime: p.mime, w: p.w, h: p.h,
        size: p.size, orig: p.orig || p.size, nome: file.name || 'imagem', criado: new Date().toISOString(), arquivada: false
      };
      return put(rec).then(function () { cache.push(rec); return rec; });
    });
  };
  var update = function (id, patch) {
    var rec = cache.filter(function (r) { return r.id === id; })[0];
    if (!rec) return Promise.resolve(null);
    Object.keys(patch).forEach(function (k) { rec[k] = patch[k]; });
    return rec.exemplo ? Promise.resolve(rec) : put(rec);
  };
  var setAvatar = function (pid, file) {
    return process(file, { square: true }).then(function (p) {
      var id = 'avatar-' + pid, old = cache.filter(function (r) { return r.id === id; })[0];
      if (old) { if (urls[id]) { URL.revokeObjectURL(urls[id]); delete urls[id]; } cache.splice(cache.indexOf(old), 1); }
      var rec = { id: id, pid: pid, tipo: 'avatar', blob: p.blob, mime: p.mime, criado: new Date().toISOString() };
      return put(rec).then(function () { cache.push(rec); return rec; });
    });
  };
  var avatar = function (pid) {
    var r = cache.filter(function (x) { return x.id === 'avatar-' + pid; })[0];
    return r ? urlOf(r) : null;
  };
  var list = function (pid) { return cache.filter(function (r) { return r.pid === +pid && r.tipo !== 'avatar'; }); };
  var get = function (id) { return cache.filter(function (r) { return r.id === id; })[0]; };
  var kb = function (n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.round(n / 1024) + ' KB'; };

  return { ready: ready, add: add, update: update, list: list, get: get, url: urlOf, setAvatar: setAvatar, avatar: avatar, process: process, TIPOS: TIPOS, ETAPAS: ETAPAS, kb: kb, persistent: function () { return !!db; } };
})();
