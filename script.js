/* =========================================================
   CULTURA — script.js
   Alur: Home → Booth → Detail suku → Choose Frame → Kamera → Susun → Hasil (+ QR)
   ========================================================= */
(() => {
  'use strict';
  console.log('CULTURA v20261126 dimuat');

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DATA SUKU  (c1 → c2 = gradasi latar frame 2)
     --------------------------------------------------------- */
  const SUKU = [
    { id: 'toba', slug: 'batak-toba', name: 'BATAK TOBA', c1: '#bd1528', c2: '#3b0710',
      desc: 'Suku Batak Toba merupakan salah satu kelompok etnis yang berasal dari kawasan sekitar Danau Toba, Sumatera Utara. Dalam tradisi lisan, asal-usul masyarakat Batak Toba sering dikaitkan dengan Pusuk Buhit di Pulau Samosir, yang dipercaya sebagai tempat awal kehidupan leluhur mereka. Seiring waktu, masyarakat Toba berkembang dan menyebar ke berbagai wilayah di sekitar Danau Toba hingga ke daerah lain di Sumatera Utara. Identitas budayanya dikenal melalui sistem marga, falsafah Dalihan Na Tolu, kain ulos, serta tradisi adat yang diwariskan secara turun-temurun.' },
    { id: 'karo', slug: 'batak-karo', name: 'BATAK KARO', c1: '#f10c0c', c2: '#8a0000',
      desc: 'Suku Batak Karo berasal dari dataran tinggi Karo yang terletak di bagian utara Sumatera Utara. Masyarakatnya telah lama membangun kehidupan melalui pertanian, perdagangan, dan hubungan antarkampung di wilayah pegunungan. Sejarah masyarakat Karo berkembang melalui kelompok-kelompok kuta atau perkampungan tradisional yang memiliki aturan adat dan sistem kekerabatan tersendiri. Kebudayaan Karo memiliki ciri khas yang kuat, mulai dari rumah adat Siwaluh Jabu, sistem marga, kain uis, hingga ornamen tradisional seperti pengretret yang menjadi salah satu identitas visual masyarakat Karo.' },
    { id: 'simalungun', slug: 'batak-simalungun', name: 'BATAK SIMALUNGUN', c1: '#7b0000', c2: '#3d0000',
      desc: 'Suku Batak Simalungun berasal dari wilayah Kabupaten Simalungun dan sekitarnya. Sejarah masyarakatnya berkaitan erat dengan perkembangan kerajaan-kerajaan lokal yang pernah berdiri di kawasan tersebut, seperti Kerajaan Siantar, Tanah Jawa, dan Panei. Kehidupan masyarakat Simalungun berkembang melalui tradisi pertanian, sistem kerajaan, serta hubungan kekerabatan yang diwariskan antargenerasi. Identitas budayanya tercermin melalui rumah adat Bolon, kain hiou, bahasa Simalungun, serta ornamen khas yang memiliki makna filosofis dalam kehidupan masyarakatnya.' },
    { id: 'pakpak', slug: 'batak-pakpak', name: 'BATAK PAKPAK', c1: '#d40000', c2: '#5e0000',
      desc: 'Suku Batak Pakpak berasal dari wilayah dataran tinggi bagian barat laut Sumatera Utara, terutama Kabupaten Dairi dan Pakpak Bharat. Masyarakat Pakpak telah lama hidup dalam lingkungan perbukitan dan hutan yang membentuk kehidupan sosial serta tradisi mereka. Secara historis, masyarakatnya berkembang dalam kelompok-kelompok komunitas yang memiliki wilayah dan aturan adat masing-masing. Salah satu ciri khas budayanya adalah sistem kekerabatan Sulang Silima, rumah adat Sapo Jojong, serta berbagai motif ornamen tradisional yang menggambarkan hubungan manusia dengan alam dan kehidupan sosial.' },
    { id: 'angkola', slug: 'batak-angkola', name: 'BATAK ANGKOLA', c1: '#0b4a18', c2: '#7a6a1a',
      desc: 'Suku Batak Angkola berasal dari wilayah Tapanuli bagian selatan, khususnya kawasan Angkola, Sipirok, dan Padangsidimpuan. Sejarah masyarakat Angkola berkembang melalui komunitas-komunitas adat yang memiliki hubungan erat dengan kehidupan agraris dan sistem kekerabatan. Masyarakatnya memiliki kedekatan budaya dan bahasa dengan Mandailing, tetapi tetap mempertahankan identitas adat tersendiri. Warisan budayanya dapat ditemukan melalui rumah adat Bagas Godang, kain tradisional, bahasa Angkola, serta kesenian tortor yang menjadi bagian dari berbagai upacara adat.' },
    { id: 'mandailing', slug: 'batak-mandailing', name: 'BATAK MANDAILING', c1: '#c8843b', c2: '#f1d7b0',
      desc: 'Suku Batak Mandailing berasal dari wilayah Mandailing, terutama kawasan Mandailing Natal di bagian selatan Sumatera Utara. Masyarakatnya berkembang melalui kehidupan perkampungan yang dipimpin oleh tokoh adat dan memiliki sistem pemerintahan tradisional. Sejarah Mandailing juga dipengaruhi oleh perkembangan perdagangan serta penyebaran Islam yang membentuk karakter sosial dan kebudayaannya. Identitas budaya Mandailing dikenal melalui rumah adat Bagas Godang, Gordang Sambilan, kain ulos atau abit godang, serta tradisi adat yang masih dipertahankan hingga sekarang.' },
    { id: 'melayu', slug: 'melayu', name: 'MELAYU', c1: '#ffd21a', c2: '#e0a800',
      desc: 'Suku Melayu merupakan salah satu kelompok etnis yang telah lama mendiami kawasan pesisir timur Sumatera Utara. Sejarah masyarakat Melayu di wilayah ini berkaitan erat dengan perkembangan kerajaan-kerajaan Melayu, jalur perdagangan maritim, serta penyebaran agama Islam. Salah satu kerajaan yang memiliki pengaruh besar adalah Kesultanan Deli yang berkembang di kawasan Medan dan sekitarnya. Kebudayaan Melayu tercermin melalui bahasa, adat istiadat, seni tari, musik tradisional, kain songket, serta peninggalan arsitektur seperti Istana Maimun.' },
    { id: 'nias', slug: 'nias', name: 'NIAS', c1: '#000000', c2: '#5b4a12',
      desc: 'Suku Nias merupakan kelompok etnis asli yang berasal dari Kepulauan Nias di sebelah barat Pulau Sumatera. Masyarakatnya berkembang dalam komunitas-komunitas adat yang memiliki tradisi, bahasa, dan sistem sosial tersendiri. Pada masa lalu, kehidupan masyarakat Nias banyak dipengaruhi oleh struktur sosial, kepemimpinan adat, serta tradisi megalitik yang masih dapat ditemukan melalui peninggalan batu-batu besar di berbagai desa. Kebudayaan Nias dikenal melalui rumah adat Omo Hada, tradisi lompat batu atau Fahombo, tari perang, serta ukiran kayu dengan bentuk dan makna simbolis.' }
  ];
  const sukuById = id => SUKU.find(s => s.id === id);

  /* ---------------------------------------------------------
     ASET SVG
       Semua SVG berukuran kanvas 1440x1024. Bounding box (area yang benar-benar
       berisi gambar) dihitung dari file SVG-mu, supaya tiap elemen bisa dipotong
       rapi & responsif. Kalau kamu mengganti SVG, jalankan ulang & ubah angkanya.
     --------------------------------------------------------- */
  const A = 'assets/svg/';
  const ORN_URL   = s => `${A}ornaments/ornament-${s.slug}.svg`;
  const FRAME_URL = (s, n) => `${A}frames/frame-${s.slug}-${n}.svg`;
  const BB = {
    panel: { x: 322, y: 55,  w: 750, h: 915 },
    orn: {
      toba:       { x: 319, y: 141, w: 731,  h: 742 },
      karo:       { x: 169, y: 315, w: 1101, h: 393 },
      simalungun: { x: 185, y: 346, w: 1070, h: 332 },
      pakpak:     { x: 311, y: 84,  w: 818,  h: 856 },
      angkola:    { x: 407, y: 63,  w: 626,  h: 897 },
      mandailing: { x: 238, y: 185, w: 963,  h: 654 },
      melayu:     { x: 433, y: 47,  w: 574,  h: 929 },
      nias:       { x: 140, y: 246, w: 1160, h: 532 }
    }
  };

  /* Potong SVG 1440x1024 ke bounding box-nya (pakai CSS, tetap tajam) */
  function crop(src, bb) {
    const s = document.createElement('span');
    s.className = 'crop';
    s.style.aspectRatio = `${bb.w} / ${bb.h}`;
    s.style.setProperty('--ar', (bb.w / bb.h).toFixed(4));
    const img = new Image();
    img.src = src; img.alt = ''; img.draggable = false;
    img.style.width = (1440 / bb.w * 100) + '%';
    img.style.left  = (-bb.x / bb.w * 100) + '%';
    img.style.top   = (-bb.y / bb.h * 100) + '%';
    s.appendChild(img);
    return s;
  }

  const imgCache = new Map();
  function loadImg(src) {
    if (!imgCache.has(src)) {
      imgCache.set(src, new Promise(res => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = () => res(null);
        i.src = (window.ASSET_DATA && window.ASSET_DATA[src]) || src;
      }));
    }
    return imgCache.get(src);
  }

  /* ---------------------------------------------------------
     FRAME
       Frame 1 (portrait 1080x1440): 2 slot foto tersusun atas-bawah. Setengah atas
       berupa blok warna dengan lubang berbentuk ornamen → foto kelihatan lewat lubang
       itu, jadi KEDUA slot harus diisi foto (foto digambar DI BAWAH frame).
       Frame 2 (landscape 1500x1000): dibuat dari kode (pola ornamen + 1 foto besar
       berbingkai putih + 3 foto di kanan). Wajib 4 foto.
     --------------------------------------------------------- */
  const MAX_PHOTOS = 4;
  const FRAME = {
    1: { w: 1080, h: 1440, min: 1, k: .5, rk: 720 / 1080,
         slots: [ { x: 0, y: 0,   w: 1080, h: 720 },
                  { x: 0, y: 720, w: 1080, h: 720 } ] },
    2: { w: 1500, h: 1000, min: 4, k: .6, rk: 960 / 1500,
         slots: [ { x: 198, y: 300, w: 600, h: 400, border: 16 },
                  { x: 996, y: 0,   w: 504, h: 333 },
                  { x: 996, y: 333, w: 504, h: 334 },
                  { x: 996, y: 667, w: 504, h: 333 } ] }
  };

  /* ---------------------------------------------------------
     FILTER KAMERA
     --------------------------------------------------------- */
  const FILTERS = {
    original: 'none',
    bw:       'grayscale(1) contrast(1.1)',
    vintage:  'sepia(.5) contrast(1.05) saturate(.3) brightness(1.04)',
    dreamy:   'brightness(1.35) contrast(.9) saturate(1.1) blur(1.2px)'
  };
  const hasCtxFilter = 'filter' in CanvasRenderingContext2D.prototype;

  /* ---------------------------------------------------------
     STATE
     --------------------------------------------------------- */
  const state = {
    suku: null, frame: 1, filter: 'original',
    photos: [],            // { canvas, thumb, clip(Blob|null), clipMs, vid }
    assign: [],            // index foto untuk tiap slot frame
    mode: 'photo',         // 'photo' | 'video'
    holes: [],             // posisi thumbnail (0-3) yang foto-nya dihapus & menunggu retake
    camSel: null           // index foto yang sedang dipilih di kamera (menampilkan ikon tempat sampah)
  };

  const MIMES = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const pickMime = () => (window.MediaRecorder ? MIMES.find(m => MediaRecorder.isTypeSupported(m)) : '') || '';
  const extOf = mime => (mime || '').includes('mp4') ? 'mp4' : 'webm';

  /* =========================================================
     KURSOR CUSTOM — lingkaran hitam, pink saat di atas navigasi
     ========================================================= */
  (function cursor() {
    const el = $('#cursor');
    let tx = -100, ty = -100, cx = tx, cy = ty;
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX; ty = e.clientY;
      el.classList.add('on');
      const t = e.target;
      el.classList.toggle('is-nav', !!(t.closest && t.closest('.nav-link, .logo')));
      el.classList.toggle('is-link', !!(t.closest && t.closest('a, button, .slot-hit, .thumb, .orn-card')) && !(t.closest && t.closest('.nav-link, .logo')));
    }, { passive: true });
    addEventListener('pointerdown', () => el.classList.add('is-down'));
    addEventListener('pointerup', () => el.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => el.classList.remove('on'));
    (function tick() {
      cx += (tx - cx) * .32; cy += (ty - cy) * .32;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(tick);
    })();
  })();

  /* =========================================================
     ROUTER (pindah halaman + transisi)
     ========================================================= */
  const views = {};
  $$('.view').forEach(v => views[v.id.replace('view-', '')] = v);
  let current = 'home';

  function go(name) {
    if (name === current) return;
    const prev = current; current = name;
    document.body.dataset.view = name;
    document.body.dataset.theme = views[name].dataset.theme;
    views[prev].classList.remove('is-active');
    views[prev].classList.add('is-leaving');
    setTimeout(() => views[prev].classList.remove('is-leaving'), 750);
    views[name].classList.add('is-active');
    $$('.nav-link').forEach(a => a.classList.toggle('is-current',
      (a.dataset.nav === 'home' && name === 'home') || (a.dataset.nav === 'booth' && (name === 'booth' || name === 'detail'))));
    onLeave(prev); onEnter(name);
  }
  function onLeave(v) {
    if (v === 'home') stopOrnField();
    if (v === 'camera') stopCamera();
    if (v === 'edit') stopEdit();
    if (v === 'result') stopResult();
  }
  function onEnter(v) {
    if (v === 'home') startOrnField();
    if (v === 'camera') startCamera();
    if (v === 'edit') buildEdit();
    if (v === 'result') buildResult();
  }

  $$('[data-nav]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const t = a.dataset.nav;
    if (t === 'contact') openModal('contactModal');
    else { closeModals(); go(t === 'home' ? 'home' : 'booth'); }
  }));

  /* =========================================================
     MODAL
     ========================================================= */
  function openModal(id) {
    const m = document.getElementById(id);
    m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
  }
  function closeModals() {
    $$('.modal.is-open').forEach(m => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); });
  }
  $$('.modal').forEach(m => m.addEventListener('click', e => {
    if (e.target === m || e.target.closest('[data-close]')) closeModals();
  }));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

  /* =========================================================
     1. HOME — ornamen bergerak acak di belakang siluet pulau
     ========================================================= */
  const ornField = $('#ornField');
  const floaters = [];
  let ornTimers = [];
  (function buildOrnField() {
    const list = [...SUKU, ...SUKU.slice(0, 3)];
    list.forEach((s, i) => {
      const f = document.createElement('div');
      f.className = 'floater';
      const w = 11;
      f.style.width = `min(${w}vw, ${w * 1.4}vh)`;
      f.appendChild(crop(ORN_URL(s), BB.orn[s.id]));
      f.style.opacity = '0';
      ornField.appendChild(f);
      floaters.push(f);
    });
  })();
  function placeFloater(el, instant) {
    const W = ornField.clientWidth || innerWidth, H = ornField.clientHeight || innerHeight;
    const bw = el.offsetWidth || 120;
    // lebih sering di area kosong di sekeliling pulau supaya terlihat "di belakang" siluet
    const r = Math.random();
    const [fx, fy] = r < .3 ? [rand(0, .92), rand(.1, .2)] : r < .58 ? [rand(0, .92), rand(.78, .9)]
                   : r < .76 ? [rand(-.03, .07), rand(.2, .8)] : r < .94 ? [rand(.85, .95), rand(.2, .8)] : [rand(0, .9), rand(.1, .85)];
    const x = fx * (W - bw * .5), y = fy * (H - bw * .5);
    const rot = rand(-80, 80), sc = 1;
    el.style.transition = instant ? 'none' : `transform ${rand(5, 9).toFixed(1)}s ease-in-out, opacity 1.2s ease`;
    el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${sc})`;
    el.style.opacity = '.92';
  }
  function startOrnField() {
    stopOrnField();
    floaters.forEach((f, i) => {
      placeFloater(f, true);
      if (reduceMotion) return;
      const loop = () => { placeFloater(f, false); ornTimers[i] = setTimeout(loop, rand(4500, 9000)); };
      ornTimers[i] = setTimeout(loop, rand(200, 1800));
    });
  }
  function stopOrnField() { ornTimers.forEach(clearTimeout); ornTimers = []; }
  addEventListener('resize', () => { if (current === 'home') floaters.forEach(f => placeFloater(f, true)); });

  /* =========================================================
     2. BOOTH — pilih suku (blur → fokus + label saat hover)
     ========================================================= */
  (function buildBooth() {
    const grid = $('#boothGrid');
    SUKU.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'orn-card'; b.dataset.id = s.id;
      b.setAttribute('aria-label', s.name);
      const bb = BB.orn[s.id];
      const box = document.createElement('span');
      box.className = 'orn-box';
      box.style.setProperty('--ar', (bb.w / bb.h).toFixed(4));
      box.style.setProperty('--i', i);
      box.appendChild(crop(ORN_URL(s), bb));
      const lab = document.createElement('span');
      lab.className = 'orn-label'; lab.textContent = s.name;
      box.appendChild(lab);
      b.appendChild(box);
      b.addEventListener('click', () => openSuku(s.id));
      grid.appendChild(b);
    });
  })();

  /* =========================================================
     3. DETAIL SUKU
     ========================================================= */
  function openSuku(id) {
    const s = sukuById(id);
    state.suku = s;
    $('#dTitle').textContent = s.name;
    $('#dDesc').textContent = s.desc;
    const bg = $('#dPanelBg'); bg.replaceChildren();
    const pc = crop(A + 'dot-panel.svg', BB.panel); pc.className = 'crop panel-crop'; bg.replaceWith(pc); pc.id = 'dPanelBg';
    const o = $('#dOrn'); o.replaceChildren();
    const bb = BB.orn[id];
    o.style.setProperty('--ar', (bb.w / bb.h).toFixed(4));
    o.appendChild(crop(ORN_URL(s), bb));
    // restart animasi masuk
    const det = $('.detail');
    det.classList.remove('re'); void det.offsetWidth;
    ['.detail-text h2', '.detail-text p', '.detail-panel', '.detail-actions'].forEach(q => {
      const el = $(q, det); el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    });
    loadImg(FRAME_URL(s, 1));       // preload frame 1
    go('detail');
  }
  $('#btnBack').addEventListener('click', () => go('booth'));
  $('#btnTry').addEventListener('click', async () => {
    await drawFramePreviews();
    openModal('frameModal');
  });
  $$('[data-frame]').forEach(b => b.addEventListener('click', () => startSession(+b.dataset.frame)));

  $('#btnCamBack').addEventListener('click', async () => {
    await drawFramePreviews();
    openModal('frameModal');
  });

  function startSession(no) {
    state.frame = no; state.photos = []; state.assign = []; state.mode = 'photo';
    state.holes = []; state.camSel = null;
    state.filter = 'original';
    camFull.dataset.filter = 'original';
    $$('.filter').forEach(x => x.classList.toggle('is-active', x.dataset.filter === 'original'));
    closeModals();
    if (current === 'camera') {
      renderCamThumbs();
      setCaption('Snap Your Culture!');
      return;
    }
    go('camera');
  }

  /* =========================================================
     FRAME RENDERING (canvas)
     ========================================================= */
  const srcSize = s => s instanceof HTMLVideoElement ? [s.videoWidth, s.videoHeight]
                    : [s.naturalWidth || s.width, s.naturalHeight || s.height];
  function drawCover(ctx, src, x, y, w, h, mirror) {
    const [sw, sh] = srcSize(src);
    if (!sw || !sh) return;
    const sc = Math.max(w / sw, h / sh), dw = sw * sc, dh = sh * sc;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.translate(x + w / 2, y + h / 2);
    if (mirror) ctx.scale(-1, 1);
    ctx.drawImage(src, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  const overlayCache = {};
  const ovKey = (s, no, k) => `${s.id}-${no}-${k.toFixed(4)}`;

  async function drawPattern(x, s, W, H, k) {
    const g = x.createLinearGradient(W * .85, 0, W * .1, H);
    g.addColorStop(0, s.c1); g.addColorStop(1, s.c2);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const im = await loadImg(ORN_URL(s)); if (!im) return;
    const bb = BB.orn[s.id], sc = Math.min(140 * k / bb.w, 140 * k / bb.h);
    const tile = document.createElement('canvas');
    tile.width = Math.max(2, Math.ceil(bb.w * sc)); tile.height = Math.max(2, Math.ceil(bb.h * sc));
    const t = tile.getContext('2d');
    t.drawImage(im, bb.x, bb.y, bb.w, bb.h, 0, 0, tile.width, tile.height);
    t.globalCompositeOperation = 'source-in'; t.fillStyle = '#fff'; t.fillRect(0, 0, tile.width, tile.height);
    const stepX = 190 * k, stepY = 170 * k, areaW = 996 * k;
    x.save(); x.beginPath(); x.rect(0, 0, areaW, H); x.clip(); x.globalAlpha = .93;
    for (let r = 0; r * stepY < H + stepY; r++)
      for (let c = -1; c * stepX < areaW + stepX; c++)
        x.drawImage(tile, c * stepX + (r % 2 ? stepX / 2 : 0) + (stepX - tile.width) / 2, r * stepY + (stepY - tile.height) / 2);
    x.restore();
  }

  async function prepareFrame(no, s, k) {
    const key = ovKey(s, no, k);
    if (overlayCache[key]) return overlayCache[key];
    const F = FRAME[no], c = document.createElement('canvas');
    c.width = Math.round(F.w * k); c.height = Math.round(F.h * k);
    const x = c.getContext('2d');
    if (no === 1) {
      const im = await loadImg(FRAME_URL(s, 1));
      if (im) x.drawImage(im, 0, 0, c.width, c.height);
      else { x.fillStyle = s.c1; x.fillRect(0, 0, c.width, c.height / 2); }
    } else await drawPattern(x, s, c.width, c.height, k);
    return (overlayCache[key] = c);
  }

  /* gambar frame: foto di bawah (frame 1) atau pola di bawah (frame 2) */
  function drawFrame(ctx, no, s, k, srcs) {
    const F = FRAME[no], ov = overlayCache[ovKey(s, no, k)];
    ctx.save();
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, F.w * k, F.h * k);
    if (no === 2 && ov) ctx.drawImage(ov, 0, 0);
    F.slots.forEach((sl, i) => {
      if (sl.border) { const b = sl.border; ctx.fillStyle = '#fff'; ctx.fillRect((sl.x - b) * k, (sl.y - b) * k, (sl.w + 2 * b) * k, (sl.h + 2 * b) * k); }
      const src = srcs[i];
      if (src) drawCover(ctx, src, sl.x * k, sl.y * k, sl.w * k, sl.h * k, false);
      else { ctx.fillStyle = '#dcdcdc'; ctx.fillRect(sl.x * k, sl.y * k, sl.w * k, sl.h * k); }
    });
    if (no === 1 && ov) ctx.drawImage(ov, 0, 0);
    ctx.restore();
  }

  /* foto contoh (hitam-putih) untuk pop up Choose Frame */
  let sampleCanvas = null;
  function makeSample() {
    if (sampleCanvas) return sampleCanvas;
    const c = document.createElement('canvas'); c.width = 900; c.height = 600;
    const x = c.getContext('2d');
    let g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#f4f4f4'); g.addColorStop(1, '#b9b9b9');
    x.fillStyle = g; x.fillRect(0, 0, 900, 600);
    x.fillStyle = 'rgba(255,255,255,.85)';
    [[160, 120, 90], [260, 110, 70], [620, 90, 80], [720, 100, 60]].forEach(([cx, cy, r]) => { x.beginPath(); x.ellipse(cx, cy, r * 1.6, r * .5, 0, 0, 7); x.fill(); });
    x.fillStyle = '#8d8d8d'; x.beginPath(); x.moveTo(0, 420); x.lineTo(180, 260); x.lineTo(330, 340); x.lineTo(520, 190); x.lineTo(700, 330); x.lineTo(900, 250); x.lineTo(900, 600); x.lineTo(0, 600); x.fill();
    x.fillStyle = '#6c6c6c'; x.beginPath(); x.moveTo(0, 500); x.lineTo(240, 380); x.lineTo(430, 470); x.lineTo(650, 360); x.lineTo(900, 480); x.lineTo(900, 600); x.lineTo(0, 600); x.fill();
    return (sampleCanvas = c);
  }
  async function drawFramePreviews() {
    const s = state.suku, sample = makeSample();
    for (const n of [1, 2]) {
      const k = .42, F = FRAME[n], c = $('#fp' + n);
      await prepareFrame(n, s, k);
      c.width = Math.round(F.w * k); c.height = Math.round(F.h * k);
      drawFrame(c.getContext('2d'), n, s, k, F.slots.map(() => sample));
    }
  }

  /* =========================================================
     4. KAMERA
     ========================================================= */
  const cam = { stream: null, busy: false, video: $('#camVideo'), token: 0 };
  const camFull = $('#camFull'), shutter = $('#shutter');

  function setCaption(t) { $('#camCaption').textContent = t; }
  function camError(msg) { const e = $('#camError'); e.hidden = !msg; e.textContent = msg || ''; }

  async function startCamera() {
    stopCamera();
    setCaption('Snap Your Culture!'); camError('');
    renderCamThumbs();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      camError('Kamera hanya bisa dipakai lewat https atau localhost. Buka situs lewat server (lihat README).'); return;
    }
    try {
      cam.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      if (current !== 'camera') { stopCamera(); return; }
      cam.video.srcObject = cam.stream;
      await cam.video.play().catch(() => {});
      camFull.classList.add('live');
      startCamPreview();
    } catch (e) {
      camError('Kamera tidak bisa diakses. Izinkan akses kamera di browser, lalu muat ulang halaman.');
    }
  }
  function stopCamera() {
    cam.token++;                                  // batalkan hitung mundur yang sedang berjalan
    cam.busy = false; shutter.classList.remove('busy');
    if (cam.stream) cam.stream.getTracks().forEach(t => t.stop());
    cam.stream = null; cam.video.srcObject = null; camFull.classList.remove('live');
    stopCamPreview();
    $('#countdown').replaceChildren();
  }

  /* preview kamera: video digambar ke canvas lalu dipotong dengan island.svg
     (tidak pakai CSS mask, jadi tetap tampil di semua browser & saat dibuka via file://) */
  const camCanvas = $('#camCanvas'), camCtx = camCanvas.getContext('2d');
  const camBuf = document.createElement('canvas'); camBuf.width = 960; camBuf.height = 683;
  const camBufCtx = camBuf.getContext('2d', { willReadFrequently: !hasCtxFilter });
  let camRaf = 0, islandImg = null;
  loadImg(`${A}island.svg`).then(im => { islandImg = im; });
  function camFrame() {
    if (!cam.stream) return;
    if (cam.video.readyState >= 2 && cam.video.videoWidth) {
      paintCam(camBufCtx, camBuf.width, camBuf.height);
      camCtx.globalCompositeOperation = 'source-over';
      camCtx.clearRect(0, 0, camCanvas.width, camCanvas.height);
      camCtx.drawImage(camBuf, 0, 0, camCanvas.width, camCanvas.height);
      if (islandImg) {                                   // potong sesuai siluet pulau
        camCtx.globalCompositeOperation = 'destination-in';
        camCtx.drawImage(islandImg, 0, 0, camCanvas.width, camCanvas.height);
        camCtx.globalCompositeOperation = 'source-over';
      }
    }
    camRaf = requestAnimationFrame(camFrame);
  }
  function startCamPreview() { cancelAnimationFrame(camRaf); camRaf = requestAnimationFrame(camFrame); }
  function stopCamPreview() { cancelAnimationFrame(camRaf); camCtx.clearRect(0, 0, camCanvas.width, camCanvas.height); }

  /* filter */
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.filter'); if (!b) return;
    state.filter = b.dataset.filter;
    $$('.filter').forEach(x => x.classList.toggle('is-active', x === b));
    camFull.dataset.filter = state.filter;
  });

  function pixelFilter(ctx, W, H) {
    const f = state.filter; if (f === 'original') return;
    const d = ctx.getImageData(0, 0, W, H), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2], y = .3 * r + .59 * g + .11 * b;
      if (f === 'bw') { const v = Math.min(255, y * 1.08); p[i] = p[i + 1] = p[i + 2] = v; }
      else if (f === 'vintage') { p[i] = Math.min(255, y * 1.07 + 18); p[i + 1] = Math.min(255, y * .95 + 10); p[i + 2] = y * .78; }
      else { p[i] = Math.min(255, r * 1.25 + 14); p[i + 1] = Math.min(255, g * 1.25 + 10); p[i + 2] = Math.min(255, b * 1.25 + 16); }
    }
    ctx.putImageData(d, 0, 0);
  }
  function fxOverlay(ctx, W, H) {
    const f = state.filter; if (f !== 'vintage' && f !== 'dreamy') return;
    const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .65);
    if (f === 'vintage') { g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,0,.35)'); }
    else { g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,214,232,.32)'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  /* gambar frame kamera (cermin, crop 3:2, + filter) ke canvas */
  function paintCam(ctx, W, H) {
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    if (hasCtxFilter) ctx.filter = FILTERS[state.filter] || 'none';
    drawCover(ctx, cam.video, 0, 0, W, H, true);
    ctx.restore();
    if (!hasCtxFilter) pixelFilter(ctx, W, H);
    fxOverlay(ctx, W, H);
  }

  shutter.addEventListener('click', snap);
  async function snap() {
    if (cam.busy || !cam.stream || !cam.video.videoWidth) return;
    if (state.photos.length >= MAX_PHOTOS) { setCaption('Maksimal 4 foto — tekan Retake untuk mengulang'); return; }
    const token = ++cam.token;
    cam.busy = true; shutter.classList.add('busy');
    if (state.camSel != null) { state.camSel = null; renderCamThumbs(); }
    setCaption('Smile!');

    // rekam video selama timer berjalan (canvas yang sudah ber-filter)
    const mime = pickMime(), chunks = [];
    const cc = document.createElement('canvas'); cc.width = 720; cc.height = 480;
    const cx = cc.getContext('2d', { willReadFrequently: !hasCtxFilter });
    let running = true, rec = null;
    if (mime) {
      try {
        rec = new MediaRecorder(cc.captureStream(30), { mimeType: mime, videoBitsPerSecond: 2500000 });
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.start(100);
      } catch (e) { rec = null; }
    }
    const t0 = performance.now();
    (function loop() { if (!running) return; paintCam(cx, 720, 480); requestAnimationFrame(loop); })();

    const cd = $('#countdown');
    for (let n = 3; n >= 1; n--) {
      cd.innerHTML = `<span>${n}</span>`; cd.classList.add('tick');
      await sleep(1000);
      if (token !== cam.token) { running = false; try { rec && rec.stop(); } catch (e) {} return; }
    }
    cd.replaceChildren();

    const photo = document.createElement('canvas'); photo.width = 1080; photo.height = 720;
    paintCam(photo.getContext('2d', { willReadFrequently: !hasCtxFilter }), 1080, 720);
    const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');

    await sleep(260);
    running = false;
    let clip = null;
    if (rec) {
      clip = await new Promise(res => {
        rec.onstop = () => res(chunks.length ? new Blob(chunks, { type: mime.split(';')[0] }) : null);
        try { rec.stop(); } catch (e) { res(null); }
      });
    }
    const entry = { canvas: photo, thumb: photo.toDataURL('image/jpeg', .75), clip, clipMs: performance.now() - t0, mime, vid: null };
    // kalau ada foto yang dihapus (retake), isi kotak kosong paling depan; kalau tidak, taruh di akhir
    let at = state.photos.length;
    if (state.holes.length) {
      const d = state.holes[0];
      at = camLayout().slice(0, d).filter(x => x.pi >= 0).length;
      state.holes.shift();
    }
    state.photos.splice(at, 0, entry);
    state.assign = [];
    cam.busy = false; shutter.classList.remove('busy');
    setCaption('Snap Your Culture!');
    renderCamThumbs(at);
  }

  /* Urutan kotak thumbnail: kotak "hole" = foto yang dihapus & menunggu retake */
  function camLayout() {
    const out = []; let pi = 0;
    for (let d = 0; d < MAX_PHOTOS; d++) {
      if (state.holes.includes(d)) out.push({ hole: true, pi: -1 });
      else out.push({ hole: false, pi: pi < state.photos.length ? pi++ : -1 });
    }
    return out;
  }
  const TRASH_SVG = '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';

  function renderCamThumbs(popIdx) {
    const box = $('#camThumbs'); box.replaceChildren();
    camLayout().forEach((slot, d) => {
      const p = slot.pi >= 0 ? state.photos[slot.pi] : null;
      if (!p) {
        const t = document.createElement('div');
        t.className = 'thumb empty' + (slot.hole ? ' retaking' : '');
        if (slot.hole) t.dataset.label = 'Retake';
        box.appendChild(t); return;
      }
      const armed = state.camSel === slot.pi;
      const t = document.createElement('button');
      t.type = 'button';
      t.className = 'thumb has-photo' + (armed ? ' armed' : '') + (popIdx === slot.pi ? ' pop' : '');
      t.setAttribute('aria-label', armed ? `Hapus foto ${d + 1} untuk retake` : `Foto ${d + 1} — klik untuk memilih`);
      const im = new Image(); im.src = p.thumb; im.alt = `Foto ${d + 1}`; im.draggable = false; t.appendChild(im);
      const bin = document.createElement('span'); bin.className = 'bin'; bin.innerHTML = TRASH_SVG; t.appendChild(bin);
      t.addEventListener('click', e => { e.stopPropagation(); onCamThumb(slot.pi); });
      box.appendChild(t);
    });
    const n = state.photos.length, F = FRAME[state.frame];
    $('#camCount').textContent = state.holes.length
      ? `${n} / 4 — tekan tombol kamera untuk retake`
      : state.frame === 2 ? `${n} / 4 — frame ini wajib 4 foto` : `${n} / 4 foto (minimal 1)`;
    $('#btnRetake').disabled = n === 0 || cam.busy;
    $('#btnCamNext').disabled = n < F.min;
    shutter.disabled = false;
    shutter.style.opacity = n >= MAX_PHOTOS ? '.45' : '';
  }

  /* klik foto → muncul tempat sampah; klik lagi → foto dihapus & kotaknya siap diretake */
  function onCamThumb(pi) {
    if (cam.busy) return;
    if (state.camSel !== pi) { state.camSel = pi; renderCamThumbs(); return; }
    removePhoto(pi);
  }
  function removePhoto(pi) {
    const d = camLayout().findIndex(x => x.pi === pi);
    const [p] = state.photos.splice(pi, 1);
    if (p) {
      if (p.vid) { p.vid.pause(); p.vid.removeAttribute('src'); p.vid.load(); }
      if (p.url) URL.revokeObjectURL(p.url);
    }
    if (d >= 0) { state.holes.push(d); state.holes.sort((a, b) => a - b); }
    state.camSel = null; state.assign = [];
    renderCamThumbs();
    setCaption(`Retake foto ${d + 1} — tekan tombol kamera`);
  }
  // klik di luar daftar foto → batalkan pilihan
  document.addEventListener('click', e => {
    if (state.camSel != null && !e.composedPath().some(n => n.id === 'camThumbs')) { state.camSel = null; renderCamThumbs(); }
  });
  $('#btnRetake').addEventListener('click', () => {
    if (cam.busy || !state.photos.length) return;
    removePhoto(state.photos.length - 1);   // tombol Retake = ulang foto terakhir
  });
  $('#btnCamNext').addEventListener('click', () => {
    if (cam.busy || state.photos.length < FRAME[state.frame].min) return;
    go('edit');
  });

  /* =========================================================
     5. SUSUN FOTO / VIDEO
     ========================================================= */
  const edit = { raf: 0, selSlot: null, selThumb: null };
  const editCanvas = $('#editCanvas'), slotLayer = $('#slotLayer');

  function photoVid(p) {
    if (!p.clip) return null;
    if (!p.vid) {
      const v = document.createElement('video');
      p.url = p.url || URL.createObjectURL(p.clip);
      v.src = p.url; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.play().catch(() => {});
      p.vid = v;
    }
    return p.vid;
  }
  function sources(mode) {
    return state.assign.map(pi => {
      const p = state.photos[pi]; if (!p) return null;
      if (mode === 'video') { const v = photoVid(p); if (v && v.readyState >= 2) return v; }
      return p.canvas;
    });
  }

  function initAssign() {
    const n = FRAME[state.frame].slots.length, p = state.photos.length;
    state.assign = Array.from({ length: n }, (_, i) => i % p);   // foto kurang dari slot → diulang
  }

  async function buildEdit() {
    const no = state.frame, F = FRAME[no], s = state.suku;
    if (!state.assign.length || state.assign.length !== F.slots.length) initAssign();
    edit.selSlot = edit.selThumb = null;
    const hasClips = state.photos.some(p => p.clip);
    $$('#editTabs .tab').forEach(t => {
      t.classList.toggle('is-active', t.dataset.mode === state.mode);
      if (t.dataset.mode === 'video') { t.disabled = !hasClips; t.title = hasClips ? '' : 'Perekaman video tidak didukung browser ini'; t.style.opacity = hasClips ? '' : '.4'; }
    });
    if (!hasClips) state.mode = 'photo';
    await prepareFrame(no, s, F.k);
    editCanvas.width = Math.round(F.w * F.k); editCanvas.height = Math.round(F.h * F.k);
    $('#editWrap').style.setProperty('--far', (F.w / F.h).toFixed(4));
    buildSlotHits(); renderEditThumbs(); startEditLoop();
  }
  function stopEdit() { cancelAnimationFrame(edit.raf); edit.raf = 0; state.photos.forEach(p => p.vid && p.vid.pause()); }

  function drawEdit() {
    const F = FRAME[state.frame];
    drawFrame(editCanvas.getContext('2d'), state.frame, state.suku, F.k, sources(state.mode));
  }
  function startEditLoop() {
    cancelAnimationFrame(edit.raf);
    state.photos.forEach(p => p.vid && state.mode === 'video' && p.vid.play().catch(() => {}));
    if (state.mode === 'video') {
      const step = () => { drawEdit(); edit.raf = requestAnimationFrame(step); };
      step();
    } else { state.photos.forEach(p => p.vid && p.vid.pause()); drawEdit(); }
  }

  function buildSlotHits() {
    const F = FRAME[state.frame]; slotLayer.replaceChildren();
    F.slots.forEach((sl, i) => {
      const d = document.createElement('div'); d.className = 'slot-hit'; d.dataset.i = i; d.draggable = true;
      d.style.left = (sl.x / F.w * 100) + '%'; d.style.top = (sl.y / F.h * 100) + '%';
      d.style.width = (sl.w / F.w * 100) + '%'; d.style.height = (sl.h / F.h * 100) + '%';
      d.title = `Kotak ${i + 1}`;
      d.addEventListener('click', () => pickSlot(i));
      d.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', 's:' + i); e.dataTransfer.effectAllowed = 'move'; });
      d.addEventListener('dragover', e => { e.preventDefault(); d.classList.add('over'); });
      d.addEventListener('dragleave', () => d.classList.remove('over'));
      d.addEventListener('drop', e => {
        e.preventDefault(); d.classList.remove('over');
        const [k, v] = (e.dataTransfer.getData('text/plain') || '').split(':'), n = +v;
        if (k === 't') setSlot(i, n);
        else if (k === 's' && n !== i) { const a = state.assign; [a[i], a[n]] = [a[n], a[i]]; afterEdit(); }
      });
      slotLayer.appendChild(d);
    });
  }
  function setSlot(slot, photoIdx) { state.assign[slot] = photoIdx; afterEdit(); }
  function afterEdit() {
    edit.selSlot = edit.selThumb = null;
    $$('.slot-hit', slotLayer).forEach(d => d.classList.remove('sel'));
    renderEditThumbs(); drawEdit();
  }
  function pickSlot(i) {
    if (edit.selThumb != null) { setSlot(i, edit.selThumb); return; }
    edit.selSlot = edit.selSlot === i ? null : i;
    $$('.slot-hit', slotLayer).forEach((d, j) => d.classList.toggle('sel', j === edit.selSlot));
  }
  function pickThumb(i) {
    if (edit.selSlot != null) { setSlot(edit.selSlot, i); return; }
    edit.selThumb = edit.selThumb === i ? null : i;
    renderEditThumbs();
  }
  function renderEditThumbs() {
    const box = $('#editThumbs'); box.replaceChildren();
    for (let i = 0; i < MAX_PHOTOS; i++) {
      const p = state.photos[i];
      const t = document.createElement(p ? 'button' : 'div');
      t.className = 'thumb' + (p ? '' : ' empty') + (edit.selThumb === i ? ' sel' : '');
      if (p) {
        t.type = 'button'; t.draggable = true;
        const im = new Image(); im.src = p.thumb; im.alt = `Foto ${i + 1}`; im.draggable = false; t.appendChild(im);
        const used = state.assign.map((a, si) => a === i ? si + 1 : null).filter(Boolean);
        if (used.length) { const b = document.createElement('span'); b.className = 'badge'; b.textContent = used.join(','); t.appendChild(b); }
        if (state.mode === 'video' && p.clip) { const pl = document.createElement('span'); pl.className = 'play'; t.appendChild(pl); }
        t.addEventListener('click', () => pickThumb(i));
        t.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', 't:' + i); e.dataTransfer.effectAllowed = 'copy'; });
      }
      box.appendChild(t);
    }
  }
  $('#editTabs').addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t || t.disabled) return;
    state.mode = t.dataset.mode;
    $$('#editTabs .tab').forEach(x => x.classList.toggle('is-active', x === t));
    renderEditThumbs(); startEditLoop();
  });
  $('#btnEditNext').addEventListener('click', () => go('result'));

  /* =========================================================
     6. HASIL
     ========================================================= */
  const resultCanvas = $('#resultCanvas');
  let resultRaf = 0;
  async function buildResult() {
    const no = state.frame, F = FRAME[no], s = state.suku, k = F.rk;
    await prepareFrame(no, s, k);
    resultCanvas.width = Math.round(F.w * k); resultCanvas.height = Math.round(F.h * k);
    const ctx = resultCanvas.getContext('2d');
    cancelAnimationFrame(resultRaf);
    if (state.mode === 'video') {
      state.photos.forEach(p => p.vid && p.vid.play().catch(() => {}));
      const step = () => { drawFrame(ctx, no, s, k, sources('video')); resultRaf = requestAnimationFrame(step); };
      step();
    } else drawFrame(ctx, no, s, k, sources('photo'));
    // ornamen berputar / bergerak
    const wrap = $('#spinOrns'); wrap.replaceChildren();
    const bb = BB.orn[s.id];
    ['a', 'b', 'c'].forEach((c, i) => {
      const o = document.createElement('div'); o.className = 'so so-' + c;
      o.style.setProperty('--ar', (bb.w / bb.h).toFixed(4));
      o.style.animationDelay = (i * .18) + 's';
      const sp = document.createElement('span'); sp.className = 'so-spin';
      sp.appendChild(crop(ORN_URL(s), bb)); o.appendChild(sp); wrap.appendChild(o);
    });
  }
  function stopResult() { cancelAnimationFrame(resultRaf); resultRaf = 0; state.photos.forEach(p => p.vid && p.vid.pause()); }

  /* ---------- Download → pop up QR ---------- */
  const canvasBlob = (c, type, q) => new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('toBlob gagal')), type, q));

  async function renderPhotoHi() {
    const no = state.frame, F = FRAME[no], s = state.suku;
    await prepareFrame(no, s, 1);
    const c = document.createElement('canvas'); c.width = F.w; c.height = F.h;
    drawFrame(c.getContext('2d'), no, s, 1, sources('photo'));
    return c;
  }

  async function recordComposite() {
    const no = state.frame, F = FRAME[no], s = state.suku, k = F.rk, mime = pickMime();
    if (!mime) throw new Error('MediaRecorder tidak didukung');
    await prepareFrame(no, s, k);
    const c = document.createElement('canvas'); c.width = Math.round(F.w * k); c.height = Math.round(F.h * k);
    const ctx = c.getContext('2d');
    const holder = document.createElement('div'); holder.style.cssText = 'position:fixed;left:-9999px;width:2px;height:2px;overflow:hidden';
    document.body.appendChild(holder);
    const vids = state.assign.map(pi => {
      const p = state.photos[pi]; if (!p || !p.clip) return null;
      const v = document.createElement('video'); v.src = photoVid(p).src; v.muted = true; v.playsInline = true; v.setAttribute('playsinline', '');
      holder.appendChild(v); return v;
    });
    await Promise.all(vids.map(v => !v ? 0 : new Promise(r => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 2500); })));
    const srcs = () => state.assign.map((pi, i) => (vids[i] && vids[i].readyState >= 2) ? vids[i] : (state.photos[pi] || {}).canvas || null);
    const dur = Math.min(6000, Math.max(2500, ...state.assign.map(pi => (state.photos[pi] || {}).clipMs || 0)));
    const chunks = [];
    const rec = new MediaRecorder(c.captureStream(30), { mimeType: mime, videoBitsPerSecond: 4000000 });
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.start(100);
    vids.forEach(v => { if (v) { v.currentTime = 0; v.play().catch(() => {}); } });
    const t0 = performance.now();
    await new Promise(res => { (function step() { drawFrame(ctx, no, s, k, srcs()); (performance.now() - t0 < dur) ? requestAnimationFrame(step) : res(); })(); });
    const blob = await new Promise(res => { rec.onstop = () => res(new Blob(chunks, { type: mime.split(';')[0] })); rec.stop(); });
    holder.remove();
    return { blob, ext: extOf(mime) };
  }

  /* ---------- Download ----------
     Desktop / Android : unduh langsung.
     HP (iOS dll)      : buka menu Share (bisa "Save Image" / "Save Video"); kalau browser tidak mengizinkan,
                         muncul pop up dengan tombol simpan. */
  const IS_IOS = /iP(hone|ad|od)/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const COARSE = matchMedia('(pointer: coarse)').matches;
  let lastObjUrl = null;

  const canShareFile = f => { try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [f] })); } catch (e) { return false; } };
  async function shareFile(f) {
    try { await navigator.share({ files: [f], title: 'CULTURA' }); return 'ok'; }
    catch (e) { return e && e.name === 'AbortError' ? 'cancel' : 'fail'; }
  }
  function anchorDownload(url, name) {
    const a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }

  async function getResultBlob() {
    if (state.mode === 'video') return recordComposite();
    let blob = null;
    try { blob = await canvasBlob(await renderPhotoHi(), 'image/jpeg', .95); }       // resolusi penuh (1080x1440)
    catch (e) { console.warn('Render resolusi penuh gagal, pakai tampilan layar', e); }
    if (!blob || !blob.size) blob = await canvasBlob(resultCanvas, 'image/jpeg', .95);
    return { blob, ext: 'jpg' };
  }

  async function openSaveModal(blob, ext, file, url, name) {
    const link = $('#qrDirect'), note = $('#qrNote');
    link.hidden = false; link.href = url; link.download = name;
    link.textContent = canShareFile(file) ? 'Save / Share' : 'Open file';
    link.onclick = async e => { if (canShareFile(file)) { e.preventDefault(); await shareFile(file); } };
    note.textContent = 'Tekan tombol di bawah untuk menyimpan hasilmu.';
    openModal('qrModal');
  }

  $('#btnDownload').addEventListener('click', async () => {
    const button = $('#btnDownload');
    const originalLabel = button.textContent;
    const reset = (t, ms) => { button.textContent = t; setTimeout(() => { button.textContent = originalLabel; button.disabled = false; }, ms); };
    button.disabled = true;
    button.textContent = 'Preparing…';
    const oldMsg = $('#dlMsg'); if (oldMsg) oldMsg.textContent = '';
    try {
      const { blob, ext } = await getResultBlob();
      if (!blob || !blob.size) throw new Error('File hasil kosong');
      const name = `cultura-${state.suku.id}-frame-${state.frame}.${ext}`;
      const file = new File([blob], name, { type: blob.type || (ext === 'jpg' ? 'image/jpeg' : 'video/' + ext) });
      if (lastObjUrl) URL.revokeObjectURL(lastObjUrl);
      lastObjUrl = URL.createObjectURL(blob);

      let done = false;
      if ((COARSE || IS_IOS) && canShareFile(file)) {
        const r = await shareFile(file);
        if (r === 'cancel') { reset(originalLabel, 0); return; }
        done = r === 'ok';
        if (!done) { await openSaveModal(blob, ext, file, lastObjUrl, name); reset(originalLabel, 0); return; }
      }
      if (!done) {
        if (IS_IOS) { await openSaveModal(blob, ext, file, lastObjUrl, name); reset(originalLabel, 0); return; }
        anchorDownload(lastObjUrl, name);
      }
      reset('Downloaded!', 1400);
    } catch (e) {
      console.error('Download CULTURA gagal:', e);
      button.textContent = 'Try Download Again';
      button.disabled = false;
      let msg = $('#dlMsg');
      if (!msg) { msg = document.createElement('p'); msg.id = 'dlMsg'; msg.style.cssText = 'max-width:28em;margin-top:10px;font-size:13px;line-height:1.4;color:#b00020;text-align:center'; button.after(msg); }
      msg.textContent = location.protocol === 'file:'
        ? 'Download diblokir karena situs dibuka langsung dari file. Jalankan "node server.js" lalu buka http://localhost:3000 (jangan klik dua kali index.html).'
        : `Download gagal: ${(e && e.name) || 'Error'} — ${(e && e.message) || 'tidak diketahui'}. Coba muat ulang halaman dan ulangi.`;
    }
  });

  /* =========================================================
     INIT
     ========================================================= */
  startOrnField();
  $$('.nav-link').forEach(a => a.classList.toggle('is-current', a.dataset.nav === 'home'));
})();
