// Kate English Coach: app de inglês para brasileiros, com a Kate, uma gambá sem paciência.
(() => {
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const SPK = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';

/* ---------------- progresso ---------------- */
const dayStr = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
let st = { xp: 0, streak: 0, last: '', stars: {}, mouth: 'dirty', engine: 'online', rate: '0.95', ptv: '', env: '', key: '' };
try { st = Object.assign(st, JSON.parse(localStorage.getItem('kate-st') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('kate-st', JSON.stringify(st)); } catch (e) {} };
const showStats = () => { $('xp').textContent = st.xp; $('streak').textContent = st.streak; };
const markDay = () => {
  const t = dayStr(new Date()); if (st.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  st.streak = st.last === dayStr(y) ? st.streak + 1 : 1; st.last = t;
};

/* ---------------- falas ---------------- */
const last = {};
const line = cat => {
  let a = LINES[cat]; if (st.mouth === 'clean') a = a.filter(x => !x[1]);
  if (a.length > 1) a = a.filter(x => x[0] !== last[cat]);
  const x = rnd(a); last[cat] = x[0]; return x[0];
};

/* ---------------- voz (pt-BR e en-US) ---------------- */
const WS = window.speechSynthesis;
let voices = [];
const loadVoices = () => {
  if (!WS) return; voices = WS.getVoices();
  const fill = (sel, pref, cur) => {
    const vs = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(pref));
    sel.innerHTML = '<option value="">Padrão do aparelho (recomendado)</option>' + vs.map(v => `<option value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('');
    if (cur && vs.some(v => v.name === cur)) sel.value = cur;
  };
  fill($('ptv'), 'pt', st.ptv); fill($('env'), 'en', st.env);
};
if (WS) { loadVoices(); WS.onvoiceschanged = loadVoices; }
// Por padrão NÃO força uma voz específica: só o idioma. No Android, forçar uma voz
// que o motor de voz não tem carregada deixa a fala muda.
const pickVoice = lang => {
  const want = lang === 'pt' ? st.ptv : st.env;
  return want ? voices.find(v => v.name === want) : null;
};
// emoção = tom + velocidade. A voz do celular não grita de verdade; isto é o mais perto que dá.
const MOOD = { shout: { pitch: 1.7, rate: 1.3 }, irony: { pitch: 0.8, rate: 0.9 }, happy: { pitch: 1.3, rate: 1.05 }, normal: { pitch: 1, rate: 1 } };
const SND = { log: [], started: false };
const slog = m => { SND.log.unshift(new Date().toLocaleTimeString() + ' ' + m); SND.log = SND.log.slice(0, 10); if (!$('v-set').hidden) renderSnd(); };
const keep = []; // segura as falas na memória (bug do Chrome que corta a fala)
/* Voz online: áudio do Google Tradutor tocado como arquivo (<audio>), igual ao bip.
   Não depende do motor de voz do Android. Emoção: velocidade + tom (preservesPitch=false). */
const player = new Audio();
const OMOOD = { shout: { r: 1.3, keep: false }, irony: { r: 0.9, keep: false }, happy: { r: 1.12, keep: false }, normal: { r: 1, keep: true } };
const chunks = t => { const out = []; let cur = ''; for (const w of t.split(' ')) { if ((cur + ' ' + w).length > 180) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; };
const ttsUrl = (t, lang) => 'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + (lang === 'en' ? 'en' : 'pt-BR') + '&q=' + encodeURIComponent(t);
let onlineId = 0;
const onlineSpeak = (list, id, done, fallback) => {
  // 1º áudio offline gravado (audio.js); se a frase não tiver gravação, voz online do Google
  const q = []; list.forEach(p => { const f = (self.AUDIO || {})[p.lang + '|' + p.t]; if (f) q.push({ f, p }); else chunks(p.t).forEach(c => q.push({ c, p })); });
  let i = 0;
  const next = () => {
    if (id !== onlineId) return;
    if (i >= q.length) { $('mascot').classList.remove('talk'); return done(); }
    const { c, f, p } = q[i++], m = f ? OMOOD.normal : (OMOOD[p.mood] || OMOOD.normal); // emoção já vem gravada no arquivo offline
    player.src = f || ttsUrl(c, p.lang);
    const rate = m.r * (p.lang === 'en' ? +st.rate / 0.95 : 1) * (p.slow ? 0.75 : 1);
    player.preservesPitch = player.mozPreservesPitch = player.webkitPreservesPitch = m.keep || !!p.slow;
    player.defaultPlaybackRate = player.playbackRate = rate; // definir antes de tocar (trocar o src reseta a velocidade)
    player.onended = next;
    player.onerror = () => { if (id !== onlineId) return; slog((f ? 'Áudio offline falhou.' : 'Voz online falhou (sem internet?).') + ' Tentando a voz do aparelho.'); onlineId++; fallback(); };
    player.play().then(() => { if (id !== onlineId) return; player.playbackRate = rate; $('mascot').classList.add('talk'); if (i === 1) slog((f ? 'Voz offline' : 'Voz online') + ' tocando (' + p.lang + ')'); })
      .catch(e => {
        // AbortError = este áudio foi interrompido por outro (ex.: tocou Ouvir de novo). Não é falha.
        if (id !== onlineId || e.name === 'AbortError') return;
        slog('Áudio bloqueado: ' + e.name); if (e.name === 'NotAllowedError') { $('mascot').classList.remove('talk'); done(); } else { onlineId++; fallback(); } });
  };
  next();
};
// destrava o player no primeiro toque (regra de autoplay do Chrome)
addEventListener('pointerdown', () => { if (!player.src) { player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; player.play().catch(() => {}); } }, { once: true, capture: true });

let speakId = 0;
const speak = (parts) => new Promise(res => {
  const list = parts.filter(p => p && p.t);
  if (!list.length) return res();
  if (st.engine !== 'device') {
    const oid = ++onlineId; if (WS) WS.cancel(); player.pause();
    return onlineSpeak(list, oid, res, () => deviceSpeak(list, res));
  }
  deviceSpeak(list, res);
});
const deviceSpeak = (list, res) => {
  player.pause(); onlineId++;
  if (!WS) { slog('Este navegador não tem voz.'); return res(); }
  const id = ++speakId;
  const go = () => {
    keep.length = 0;
    list.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.mood === 'shout' ? p.t.toLowerCase() : p.t);
      u.lang = p.lang === 'en' ? 'en-US' : 'pt-BR';
      const v = pickVoice(p.lang); if (v) u.voice = v;
      const m = MOOD[p.mood] || MOOD.normal;
      u.pitch = m.pitch; u.rate = (p.lang === 'en' ? +st.rate : 1) * m.rate * (p.slow ? 0.75 : 1); u.volume = 1;
      u.onstart = () => { SND.started = true; if (i === 0) slog('Falando: ' + u.lang); if (id === speakId) $('mascot').classList.add('talk'); };
      u.onerror = e => { slog('Erro da voz: ' + (e.error || '?') + ' (' + u.lang + ')'); if (i === list.length - 1) { $('mascot').classList.remove('talk'); res(); } };
      if (i === list.length - 1) u.onend = () => { if (id === speakId) $('mascot').classList.remove('talk'); res(); };
      keep.push(u); WS.speak(u);
    });
    WS.resume();
    setTimeout(() => { if (id === speakId && !WS.speaking && !SND.started) { slog('A voz não começou.'); kate('Não saiu som? Vai em Ajustes, Teste de som.', 'irony'); } }, 3000);
  };
  // se já estiver falando, cancela e espera um pouco; senão fala na hora (mantém o toque do usuário)
  if (WS.speaking || WS.pending) { WS.cancel(); setTimeout(go, 150); } else go();
};
const sayEn = (t, slow) => speak([{ t, lang: 'en', slow }]);

/* ---------------- mascote: Kate, a pin-up (poses ilustradas em kate/*.webp) ---------------- */
const STATES = ['angry', 'happy', 'roll', 'cool', 'flirt', 'dance', 'annoyed', 'cafune', 'idle-bob', 'finger', 'tongue', 'bite', 'kiss', 'facepalm', 'shimmy', 'point', 'lick', 'grimace', 'naughty', 'wink'];
const EMO = { finger: '🖕', tongue: '😛', bite: '🫦', kiss: '😘', facepalm: '🤦‍♀️', shimmy: '💃', dance: '💃', angry: '😡', flirt: '😏', cafune: '🥰', annoyed: '😤', cool: '😎', roll: '🙄', point: '👉', lick: '👅', grimace: '🤪', naughty: '😏', wink: '😉' };
// gestos por situação; o dedo do meio some no modo boca limpa
const GEST = { wrong: ['finger', 'point', 'tongue', 'grimace', 'facepalm', 'point'], right: ['bite', 'lick', 'kiss', 'naughty', 'wink', 'shimmy'], combo: ['shimmy', 'kiss', 'lick', 'naughty'], noheart: ['finger', 'facepalm', 'point'], poke: ['tongue', 'grimace', 'naughty', 'wink', 'bite', 'lick'], swipe: ['lick', 'naughty', 'bite', 'kiss', 'wink'], drag: ['finger', 'point', 'annoyed'], quit: ['tongue', 'finger', 'kiss', 'grimace'], cafune: ['bite', 'naughty', 'lick'], idle: ['wink', 'lick', 'naughty'] };
const POSE = { wink: 'wink', flirt: 'wink', kiss: 'wink', cool: 'wink', naughty: 'bite', bite: 'bite', cafune: 'bite', lick: 'lick', tongue: 'tongue', grimace: 'tongue', point: 'point', angry: 'point', annoyed: 'point', finger: 'point', facepalm: 'point' };
const STICK = { finger: '🖕', facepalm: '🤦‍♀️', grimace: '🤪', kiss: '😘', shimmy: '💃', dance: '💃', angry: '💢', naughty: '😏', happy: '✨', roll: '🙄', cafune: '🥰' };
Object.values(POSE).concat('base').forEach(p => { const i = new Image(); i.src = 'kate/' + p + '.webp'; });
const gest = k => { let a = GEST[k] || []; if (st.mouth === 'clean') a = a.filter(x => x !== 'finger'); return a.length ? rnd(a) : null; };
const M = $('mascot');
const gpop = document.createElement('span'); gpop.className = 'gpop'; M.appendChild(gpop);
const cimg = document.createElement('img'); cimg.className = 'cimg'; cimg.alt = ''; cimg.draggable = false; M.appendChild(cimg);
let faceT;
const face = (m, ms = 1800) => {
  M.classList.remove(...STATES); gpop.classList.remove('on');
  void M.offsetWidth; if (m) M.classList.add(m);
  const own = !!localStorage.getItem('kate-img');
  if (!own) cimg.src = 'kate/' + (POSE[m] || 'base') + '.webp';
  const e = own ? EMO[m] : STICK[m];
  if (m && e) { gpop.textContent = e; gpop.classList.add('on'); }
  clearTimeout(faceT); faceT = setTimeout(() => { M.classList.remove(...STATES); if (!localStorage.getItem('kate-img')) cimg.src = 'kate/base.webp'; }, ms);
};
// mood: shout (grito), happy, irony, flirt, normal
const kate = (text, mood, g) => {
  const r = $('react'); r.textContent = text;
  r.classList.toggle('shout', mood === 'shout'); r.classList.toggle('flirt', mood === 'flirt');
  const f = mood === 'shout' ? 'angry' : mood === 'happy' ? rnd(['happy', 'cool', 'flirt']) : mood === 'irony' ? rnd(['roll', 'cool']) : mood === 'flirt' ? 'flirt' : null;
  face(g || f, g ? 2800 : mood === 'shout' ? 2600 : 2200);
};
const react = (cat, mood, faceName) => { const t = line(cat); kate(t, mood, faceName || gest(cat)); speak([{ t, lang: 'pt', mood }]); };

// imagem própria como mascote (fica só no aparelho, em localStorage)
const applyMascotImg = () => { const d = localStorage.getItem('kate-img'); cimg.src = d || 'kate/base.webp'; M.classList.add('custom'); };
applyMascotImg();
$('mimg').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 360 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    try { localStorage.setItem('kate-img', c.toDataURL('image/png')); } catch (x) { localStorage.setItem('kate-img', c.toDataURL('image/jpeg', 0.85)); }
    URL.revokeObjectURL(img.src); applyMascotImg(); const t = 'Gostou do meu visual novo? Agora estuda.'; kate(t, 'flirt'); speak([{ t, lang: 'pt', mood: 'flirt' }]);
  };
  img.src = URL.createObjectURL(f); e.target.value = '';
};
$('mimgoff').onclick = () => { localStorage.removeItem('kate-img'); applyMascotImg(); };

// olhos seguem o dedo/mouse pela tela inteira
const pupils = M.querySelector('.pupils');
const look = (x, y) => {
  const r = M.getBoundingClientRect(); if (!r.width) return;
  const cx = r.left + r.width / 2, cy = r.top + r.height * 0.33, dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 200);
  pupils.style.transform = `translate(${(dx / d * 2.6 * k).toFixed(2)}px,${(dy / d * 2.6 * k).toFixed(2)}px)`;
};
addEventListener('pointermove', e => look(e.clientX, e.clientY), { passive: true });
addEventListener('pointerdown', e => { look(e.clientX, e.clientY); lastAct = Date.now(); }, { passive: true });

// piscar sozinha de vez em quando
const blink = () => { if (!M.classList.contains('cafune')) { M.classList.add('blink'); setTimeout(() => M.classList.remove('blink'), 140); } setTimeout(blink, 2200 + Math.random() * 3500); };
setTimeout(blink, 2000);

// toque = provocação, toque duplo = dança, segurar = cafuné, arrastar = irritada
let down = null, lastTap = 0, tapT, longT, dragged = false, lastAct = Date.now();
M.addEventListener('pointerdown', e => {
  down = { x: e.clientX, y: e.clientY, t: Date.now() }; dragged = false;
  try { M.setPointerCapture(e.pointerId); } catch (x) {}
  longT = setTimeout(() => { if (down && !dragged) { down.long = true; react('cafune', 'flirt'); M.classList.add('cafune'); } }, 550);
});
M.addEventListener('pointermove', e => {
  if (!down || dragged || down.long) return;
  if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 28) {
    dragged = true; clearTimeout(longT);
    if (Date.now() - down.t < 350) react('swipe', 'flirt'); else { react('drag', 'shout'); if (navigator.vibrate) navigator.vibrate(60); }
  }
});
const up = () => {
  clearTimeout(longT); if (!down) return;
  const wasLong = down.long; down = null; M.classList.remove('cafune');
  if (wasLong || dragged) return;
  const now = Date.now();
  if (now - lastTap < 320) { clearTimeout(tapT); lastTap = 0; react('dance', 'happy', rnd(['dance', 'shimmy'])); return; }
  lastTap = now;
  tapT = setTimeout(() => react('poke', rnd(['irony', 'flirt'])), 330);
};
M.addEventListener('pointerup', up); M.addEventListener('pointercancel', up);
M.addEventListener('contextmenu', e => e.preventDefault());

// parado muito tempo na trilha: ela provoca (uma vez por período parado)
setInterval(() => {
  if ($('v-path').hidden || Date.now() - lastAct < 45000) return;
  lastAct = Date.now(); const t = line('idle'); kate(t, 'irony', gest('idle')); speak([{ t, lang: 'pt', mood: 'irony' }]);
}, 5000);

/* ---------------- reconhecimento de fala ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
const listen = (onPartial) => new Promise((res, rej) => {
  if (!SR) return rej('sem-microfone');
  if (rec) { try { rec.stop(); } catch (e) {} return; }
  if (WS) WS.cancel(); player.pause(); onlineId++;
  rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
  let best = [], done = false;
  rec.onresult = e => {
    const r = e.results[e.results.length - 1];
    const all = []; for (let i = 0; i < e.results.length; i++) all.push(e.results[i][0].transcript);
    onPartial && onPartial(all.join(' '));
    if (r.isFinal) best = Array.from(r).map(a => a.transcript);
  };
  rec.onerror = e => { done = true; rec = null; rej(e.error || 'erro'); };
  rec.onend = () => { if (!done) { rec = null; res(best); } };
  try { rec.start(); } catch (e) { rec = null; rej('erro'); }
});
const micState = (btn, on) => btn && btn.classList.toggle('on', on);
const micErr = e => e === 'not-allowed' ? 'Microfone bloqueado. Libere nas permissões do Chrome.' : e === 'sem-microfone' ? 'Este navegador não tem reconhecimento de voz. Use o Chrome.' : e === 'no-speech' ? 'Não ouvi nada. Fala mais perto.' : 'O microfone falhou (' + e + '). Tenta de novo.';

/* ---------------- correção de respostas ---------------- */
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const num = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '') : String(n);
const CONTR = { "i'm":'i am',"you're":'you are',"we're":'we are',"they're":'they are',"it's":'it is',"that's":'that is',"what's":'what is',"let's":'let us',"don't":'do not',"didn't":'did not',"doesn't":'does not',"can't":'cannot',"won't":'will not',"isn't":'is not',"i'll":'i will',"we'll":'we will',"you'll":'you will',"i'd":'i would',"i've":'i have',"there's":'there is' };
const words = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\d+%/g, m => m.slice(0, -1) + ' percent')
  .replace(/\d+/g, m => num(+m)).replace(/[a-z']+/g, w => CONTR[w] || w).replace(/o'clock/g, 'oclock')
  .replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
const score = (target, said) => {
  const t = words(target), s = words(said); if (!t.length || !s.length) return 0;
  const pool = s.slice(); let hit = 0;
  for (const w of t) { const k = pool.indexOf(w); if (k > -1) { pool.splice(k, 1); hit++; } }
  const r = hit / t.length, p = hit / s.length; return p + r ? 2 * p * r / (p + r) : 0;
};
const best = (target, alts) => Math.max(0, ...alts.map(a => score(target, a)));

/* ---------------- telas ---------------- */
const VIEWS = ['path', 'lesson', 'chat', 'set'];
const show = v => {
  VIEWS.forEach(k => $('v-' + k).hidden = k !== v);
  document.body.classList.toggle('inlesson', v === 'lesson');
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.v === v || (v === 'lesson' && b.dataset.v === 'path')));
  window.scrollTo(0, 0);
};
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  if (L && !$('v-lesson').hidden && b.dataset.v !== 'path') L = null;
  if (b.dataset.v === 'path') { if (L) return show('lesson'); renderPath(); }
  show(b.dataset.v);
});

/* ---------------- trilha ---------------- */
const allUnits = []; COURSE.forEach((lv, li) => lv.units.forEach((u, ui) => allUnits.push({ li, ui, key: li + '-' + ui, u, lv })));
const unlocked = i => i === 0 || (st.stars[allUnits[i - 1].key] || 0) > 0;
const renderPath = () => {
  let i = 0, html = '';
  COURSE.forEach((lv, li) => {
    html += `<div class="lvl"><h2>${esc(lv.level)}</h2><span>${esc(lv.tag)}</span></div><div class="units">`;
    lv.units.forEach((u, ui) => {
      const k = li + '-' + ui, s = st.stars[k] || 0, ok = unlocked(i);
      html += `<button class="unit ${s ? 'done' : ''}" data-i="${i}" ${ok ? '' : 'disabled'}><span class="n">${i + 1}</span><span><b>${esc(u.t)}</b><small>${ok ? (s ? 'Feita. Toque para refazer.' : 'Toque para começar') : 'Bloqueada: termine a anterior'}</small></span><span class="stars">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span></button>`;
      i++;
    });
    html += '</div>';
  });
  $('v-path').innerHTML = html;
};
$('v-path').onclick = e => { const b = e.target.closest('.unit'); if (b && !b.disabled) startLesson(+b.dataset.i); };

/* ---------------- lição ---------------- */
let L = null;
const startLesson = i => {
  const { u } = allUnits[i];
  const pairs = shuffle(u.p);
  const kinds = ['ear', 'say', 'mc', 'tr', 'say', 'mc'];
  const q = pairs.map((p, k) => ({ k: kinds[k % kinds.length], p }));
  shuffle(u.p).slice(0, 4).forEach(p => q.push({ k: rnd(['tr', 'say']), p }));
  L = { i, q, pos: 0, hearts: 5, errors: 0, combo: 0, earned: 0, retried: new Set(), learn: 0 };
  show('lesson'); renderLearn(true);
};

/* Fase "Aprenda": cada frase com tradução e explicação da Kate, antes dos exercícios */
const renderLearn = first => {
  const { u } = allUnits[L.i], n = L.learn, [en, pt, tip] = u.p[n];
  $('hearts').textContent = L.hearts;
  $('progbar').style.width = (100 * n / u.p.length) + '%';
  $('ex').innerHTML = `<div class="step">Aula · frase ${n + 1} de ${u.p.length}</div>
    <div class="learn"><div class="prompt en" style="margin-top:0">${esc(en)}</div><div class="pt">${esc(pt)}</div>
    <div class="tip"><b>Kate:</b><span>${esc(tip || '')}</span></div>
    <div class="row"><button class="btn alt" id="hear">${SPK}Ouvir</button><button class="btn alt" id="slow">Devagar</button><button class="btn alt" id="why">Explicação</button></div></div>
    <button class="btn wide" id="gotit" style="margin-top:14px">${n + 1 < u.p.length ? 'Entendi, próxima' : 'Entendi, bora pros exercícios'}</button>
    <button class="btn alt wide" id="skip" style="margin-top:8px">Pular aula</button>`;
  $('hear').onclick = () => sayEn(en);
  $('slow').onclick = () => sayEn(en, true);
  $('why').onclick = () => speak([{ t: tip, lang: 'pt', mood: 'tip' }]);
  $('gotit').onclick = () => { L.learn++; if (L.learn < u.p.length) renderLearn(); else toExercises(); };
  $('skip').onclick = toExercises;
  const parts = [{ t: en, lang: 'en' }, { t: tip, lang: 'pt', mood: 'tip' }];
  if (first) { kate(u.i, 'irony'); parts.unshift({ t: u.i, lang: 'pt', mood: 'irony' }); } else kate(rnd(['Presta atenção.', 'Anota aí.', 'Essa é boa.', 'Olha essa.']), 'normal');
  speak(parts);
};
const toExercises = () => {
  const t = line('learnStart'); kate(t, 'irony');
  renderEx();
  speak([{ t, lang: 'pt', mood: 'irony' }]).then(() => { if (L && L.cur && L.pos === 0 && (L.cur.k === 'say' || L.cur.k === 'ear')) sayEn(L.cur.p[0]); });
};
$('quit').onclick = () => { react('quit', 'irony'); L = null; renderPath(); show('path'); };

const options = (field, right) => {
  const pool = allUnits[L.i].u.p.map(p => p[field]).filter(x => x !== right);
  return shuffle([right, ...shuffle(pool).slice(0, 3)]);
};
const renderEx = () => {
  $('hearts').textContent = L.hearts;
  $('progbar').style.width = (100 * L.pos / L.q.length) + '%';
  if (L.pos >= L.q.length) return finish();
  const ex = L.cur = L.q[L.pos], [en, pt] = ex.p;
  let h = '';
  if (ex.k === 'say') {
    h = `<div class="kind">Repita em inglês</div><div class="prompt en">${esc(en)}</div><p class="muted">${esc(pt)}</p>
      <div class="row"><button class="btn alt" id="hear">${SPK}Ouvir</button><button class="btn alt" id="slow">Devagar</button></div>
      <button class="mic" id="mic" aria-label="Falar">${MIC}</button><div class="heard" id="heard">Toque no microfone e fale</div>
      <button class="btn alt wide" id="typeit">Não posso falar agora</button><div id="typebox" hidden><textarea id="ans" placeholder="Escreva a frase em inglês"></textarea><button class="btn wide" id="check" style="margin-top:8px">Verificar</button></div>`;
  } else if (ex.k === 'ear') {
    h = `<div class="kind">O que ela disse?</div><div class="row" style="margin:8px 0 14px"><button class="btn" id="hear">${SPK}Ouvir</button><button class="btn alt" id="slow">Devagar</button></div>
      <div class="opts">${options(1, pt).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.k === 'mc') {
    h = `<div class="kind">Como se diz em inglês?</div><div class="prompt">${esc(pt)}</div>
      <div class="opts">${options(0, en).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  } else {
    h = `<div class="kind">Traduza para o inglês: fale ou escreva</div><div class="prompt">${esc(pt)}</div>
      <button class="mic" id="mic" aria-label="Falar">${MIC}</button><div class="heard" id="heard"></div>
      <textarea id="ans" placeholder="Ou escreva aqui em inglês"></textarea><button class="btn wide" id="check" style="margin-top:8px">Verificar</button>`;
  }
  $('ex').innerHTML = h + '<div id="fb"></div>';
  const hear = $('hear'), slow = $('slow');
  if (hear) hear.onclick = () => sayEn(en);
  if (slow) slow.onclick = () => sayEn(en, true);
  if (ex.k === 'ear' && L.pos > 0) sayEn(en);
  if (ex.k === 'say' && L.pos > 0) sayEn(en);
  document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = b.dataset.v === (ex.k === 'ear' ? pt : en);
    document.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.v === (ex.k === 'ear' ? pt : en)) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    judge(ok, '');
  });
  const mic = $('mic');
  if (mic) mic.onclick = () => {
    micState(mic, true); $('heard').textContent = 'Ouvindo...';
    listen(t => { $('heard').textContent = '"' + t + '"'; if ($('ans')) $('ans').value = t; })
      .then(alts => {
        micState(mic, false); if (!alts.length) { $('heard').textContent = 'Não ouvi nada. Tenta de novo.'; return; }
        $('heard').textContent = '"' + alts[0] + '"';
        judge(best(en, alts) >= 0.75, alts[0]);
      })
      .catch(e => { micState(mic, false); $('heard').textContent = micErr(e); });
  };
  if ($('typeit')) $('typeit').onclick = () => { $('typebox').hidden = false; $('typeit').hidden = true; $('ans').focus(); };
  if ($('check')) $('check').onclick = () => { const a = $('ans').value.trim(); if (a) judge(score(en, a) >= 0.8, a); };
};

// fala da lição atual (acerto/erro ligados ao assunto)
const unitLine = k => { const u = allUnits[L.i].u, b = (typeof UNIT_LINES !== 'undefined' && UNIT_LINES[u.t]) || null; if (!b) return null; let a = b[k]; if (st.mouth === 'clean') a = a.filter(x => !x[1]); return a.length ? rnd(a)[0] : null; };
const judge = (ok, said) => {
  const ex = L.cur, [en] = ex.p;
  ['mic', 'check', 'typeit'].forEach(i => { if ($(i)) $(i).disabled = true; });
  if (ok) {
    L.combo++; L.earned += 10; st.xp += 10; save(); showStats();
    const isCombo = L.combo >= 3 && L.combo % 3 === 0, ul = unitLine('ok');
    const t = isCombo ? line('combo') : ul && Math.random() < 0.6 ? ul : line('right');
    kate(t, 'happy', gest(isCombo ? 'combo' : 'right'));
    $('fb').innerHTML = `<div class="fb good"><b>Certo!</b>${said && words(said).join(' ') !== words(en).join(' ') ? '<span class="muted">Forma ideal: ' + esc(en) + '</span>' : ''}</div><button class="btn ok wide" id="next" style="margin-top:12px">Continuar</button>`;
    speak([{ t, lang: 'pt', mood: rnd(['irony', 'happy']) }]);
  } else {
    L.combo = 0; L.errors++; L.hearts--;
    $('hearts').textContent = L.hearts;
    if (!L.retried.has(L.pos)) { L.retried.add(L.q.length); L.q.push({ k: ex.k === 'say' ? 'say' : 'tr', p: ex.p }); }
    const ul = unitLine('ko'), t = ul && Math.random() < 0.6 ? ul : line('wrong'), tip = ex.p[2];
    kate(t, 'shout', gest('wrong'));
    $('fb').innerHTML = `<div class="fb bad"><b>${esc(t)}</b>O certo é:<div class="ans">${esc(en)}</div>${tip ? '<span class="muted">' + esc(tip) + '</span>' : ''}${said ? '<span class="muted">Você disse: ' + esc(said) + '</span>' : ''}</div><button class="btn hot wide" id="next" style="margin-top:12px">Continuar</button>`;
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
    speak([{ t, lang: 'pt', mood: 'shout' }, { t: 'O certo é:', lang: 'pt' }, { t: en, lang: 'en', slow: true }].concat(tip ? [{ t: tip, lang: 'pt', mood: 'tip' }] : []));
  }
  $('next').onclick = () => {
    if (L.hearts <= 0) return fail();
    L.pos++; renderEx();
  };
  $('next').scrollIntoView({ behavior: 'smooth', block: 'center' });
};

const finish = () => {
  const k = allUnits[L.i].key, stars = L.errors === 0 ? 3 : L.errors <= 2 ? 2 : 1;
  st.stars[k] = Math.max(st.stars[k] || 0, stars); st.xp += 20; markDay(); save(); showStats();
  const t = line('finish'); kate(t, 'happy'); speak([{ t, lang: 'pt', mood: 'happy' }]);
  const nxt = L.i + 1 < allUnits.length ? L.i + 1 : null;
  $('progbar').style.width = '100%';
  $('ex').innerHTML = `<div class="done"><div class="big">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>Lição concluída</h2><p class="muted">${L.errors} erro(s) · +${L.earned + 20} XP</p>
    <div class="row" style="justify-content:center">${nxt !== null ? '<button class="btn" id="go">Próxima lição</button>' : ''}<button class="btn alt" id="again">Repetir</button><button class="btn alt" id="back">Trilha</button></div></div>`;
  const i = L.i;
  if ($('go')) $('go').onclick = () => startLesson(nxt);
  $('again').onclick = () => startLesson(i);
  $('back').onclick = () => { L = null; renderPath(); show('path'); };
};
const fail = () => {
  const t = line('noheart'); kate(t, 'shout', gest('noheart')); speak([{ t, lang: 'pt', mood: 'shout' }]);
  const i = L.i;
  $('ex').innerHTML = `<div class="done"><h2>Sem vidas</h2><p class="muted">Erros fazem parte. Ficar parado, não.</p><div class="row" style="justify-content:center"><button class="btn hot" id="again">Tentar de novo</button><button class="btn alt" id="back">Trilha</button></div></div>`;
  $('again').onclick = () => startLesson(i);
  $('back').onclick = () => { L = null; renderPath(); show('path'); };
};

/* ---------------- conversa livre com IA ---------------- */
const SCENES = [
  { n: 'Kickoff com cliente', role: 'a travel manager at a US company in a kickoff meeting; the learner is the implementation specialist of a corporate travel and expense platform', open: "Good morning. I have thirty minutes. Who are you and what's the plan?" },
  { n: 'Cliente irritado', role: 'an angry customer whose employees cannot submit expense reports since yesterday', open: 'This is unacceptable. Nobody can submit expenses since yesterday. What are you going to do?' },
  { n: 'Convencer o financeiro', role: 'a skeptical CFO who thinks spreadsheets are enough', open: 'We already use spreadsheets and it works. Why should I care?' },
  { n: 'Entrevista de emprego', role: 'a demanding recruiter for an international account manager role', open: 'Tell me about yourself in under a minute.' },
  { n: 'Aeroporto: voo cancelado', role: 'a tired airline agent after a flight cancellation', open: 'Yes, your flight was cancelled. What do you need?' },
  { n: 'Bate-papo livre', role: 'a friendly American colleague chatting during a coffee break', open: "Hey! How's your week going?" }
];
$('scene').innerHTML = SCENES.map((s, i) => `<option value="${i}">${esc(s.n)}</option>`).join('');
let C = { s: 0, msgs: [] };
const level = () => { const d = Object.values(st.stars).filter(Boolean).length; return d < 4 ? 'A2' : d < 8 ? 'B1' : d < 12 ? 'B2' : 'C1'; };
const renderChat = () => {
  $('log').innerHTML = C.msgs.map(m => m.r === 'me'
    ? `<div class="m me">${esc(m.t)}</div>`
    : `<div class="m k">${esc(m.t)} <button class="btn alt" data-say="${esc(m.t)}" style="min-height:36px;padding:4px 10px;font-size:14px">Ouvir</button>${m.fix ? `<div class="fix">${m.fix}</div>` : ''}</div>`).join('');
};
$('log').onclick = e => { const b = e.target.closest('[data-say]'); if (b) sayEn(b.dataset.say); };
const startChat = () => { const s = SCENES[C.s]; C.msgs = [{ r: 'k', t: s.open }]; renderChat(); };
$('scene').onchange = e => { C.s = +e.target.value; startChat(); sayEn(SCENES[C.s].open); };

const askClaude = async prompt => {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': st.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 600, messages: [{ role: 'user', content: prompt }] })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error?.message || ('HTTP ' + r.status));
  return (j.content || []).map(c => c.text || '').join('');
};
const sendChat = async () => {
  const text = $('cmsg').value.trim(); if (!text) return;
  if (!st.key) { const t = 'Sem chave da API eu não converso. Vai em Ajustes.'; kate(t, 'irony'); speak([{ t, lang: 'pt', mood: 'irony' }]); return; }
  $('cmsg').value = ''; C.msgs.push({ r: 'me', t: text }); renderChat(); $('csend').disabled = true;
  const s = SCENES[C.s];
  const hist = C.msgs.slice(-12).map(m => (m.r === 'me' ? 'Learner: ' : 'You: ') + m.t).join('\n');
  const prompt = `You are role-playing as ${s.role}. The learner is a Brazilian professional practicing spoken English at CEFR level ${level()}. Reply naturally, with emotion and personality, in 1-3 short sentences at their level, usually ending with a question. Never break character in "reply".
Then strictly evaluate ONLY the learner's last message (may come from speech-to-text: ignore punctuation/capitalization). Any grammar error, wrong word, missing article or Portuguese-style phrasing counts as an error.
Conversation:
${hist}
Return ONLY JSON: {"verdict":"ok"|"error"|"portuguese","better":"natural corrected version (empty if ok)","why":"explicação curta em português do Brasil (empty if ok)","reply":"your in-character reply in English"}`;
  try {
    const raw = await askClaude(prompt);
    const r = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
    const reply = String(r.reply || '...');
    if (r.verdict === 'ok') {
      const t = line('right'); kate(t, 'happy');
      C.msgs.push({ r: 'k', t: reply, fix: '<b>' + esc(t) + '</b>' }); renderChat(); st.xp += 10;
      await speak([{ t, lang: 'pt', mood: 'irony' }, { t: reply, lang: 'en' }]);
    } else {
      const t = r.verdict === 'portuguese' ? (st.mouth === 'clean' ? 'EM INGLÊS! EU GAGUEJEI?' : 'EM INGLÊS, PORRA! ISSO AQUI NÃO É CHURRASCO!') : line('wrong');
      kate(t, 'shout'); if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      C.msgs.push({ r: 'k', t: reply, fix: `<span style="color:var(--bad);font-weight:700">${esc(t)}</span>${r.better ? '<br>O certo: <b>' + esc(r.better) + '</b>' : ''}${r.why ? '<br>' + esc(r.why) : ''}` });
      renderChat();
      await speak([{ t, lang: 'pt', mood: 'shout' }, r.better ? { t: 'O certo é:', lang: 'pt' } : null, r.better ? { t: r.better, lang: 'en', slow: true } : null, { t: reply, lang: 'en' }]);
    }
    save(); showStats();
  } catch (e) {
    C.msgs.push({ r: 'k', t: 'Erro: ' + e.message }); renderChat();
  } finally { $('csend').disabled = false; }
};
$('csend').onclick = sendChat;
$('cmsg').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } });
$('cmic').onclick = () => {
  micState($('cmic'), true);
  listen(t => { $('cmsg').value = t; })
    .then(alts => { micState($('cmic'), false); if (alts[0]) { $('cmsg').value = alts[0]; sendChat(); } })
    .catch(e => { micState($('cmic'), false); kate(micErr(e), 'irony'); });
};

/* ---------------- ajustes ---------------- */
$('mouth').value = st.mouth; $('engine').value = st.engine;
$('engine').onchange = e => { st.engine = e.target.value; save(); }; $('rate').value = st.rate; $('key').value = st.key;
$('mouth').onchange = e => { st.mouth = e.target.value; save(); };
$('rate').onchange = e => { st.rate = e.target.value; save(); };
$('ptv').onchange = e => { st.ptv = e.target.value; save(); };
$('env').onchange = e => { st.env = e.target.value; save(); };
$('vtest2').onclick = () => $('vtest').click();
$('vtest').onclick = () => { const t = 'ERROU, PORRA! O CERTO É:'; kate(t, 'shout'); speak([{ t, lang: 'pt', mood: 'shout' }, { t: 'Nice to meet you.', lang: 'en' }, { t: 'Agora sim. Quase nativo.', lang: 'pt', mood: 'irony' }]); };
$('keysave').onclick = () => { st.key = $('key').value.trim(); save(); $('keymsg').textContent = st.key ? 'Chave salva neste celular.' : 'Chave apagada.'; };
$('keytest').onclick = async () => {
  st.key = $('key').value.trim(); save(); $('keymsg').textContent = 'Testando...';
  try { await askClaude('Reply with just: ok'); $('keymsg').textContent = 'Chave funcionando. A conversa livre está liberada.'; }
  catch (e) { $('keymsg').textContent = 'Falhou: ' + e.message; }
};
$('reset').onclick = () => {
  if ($('reset').dataset.sure) { st.xp = 0; st.streak = 0; st.last = ''; st.stars = {}; save(); showStats(); renderPath(); $('reset').textContent = 'Progresso zerado'; delete $('reset').dataset.sure; return; }
  $('reset').dataset.sure = 1; $('reset').textContent = 'Toque de novo para confirmar';
};
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('install').hidden = false; $('instbar').hidden = false; });
addEventListener('appinstalled', () => { $('instbar').hidden = true; $('install').hidden = true; });
$('install').onclick = $('instbtn').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('install').hidden = true; $('instbar').hidden = true; };

/* ---------------- teste de som ---------------- */
const renderSnd = () => {
  const pt = voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith('pt')).length;
  const en = voices.filter(v => v.lang.toLowerCase().startsWith('en')).length;
  const info = [
    ['Voz no navegador', WS ? 'sim' : 'NÃO (use o Chrome)'],
    ['Vozes instaladas', voices.length + ' (português: ' + pt + ', inglês: ' + en + ')'],
    ['Motor de voz', st.engine === 'device' ? 'aparelho' : 'Kate offline + online'],
    ['Áudios offline', Object.keys(self.AUDIO || {}).length + ' frases gravadas'],
    ['Microfone', SR ? 'sim' : 'NÃO (use o Chrome)'],
    ['Aberto como', matchMedia('(display-mode: standalone)').matches ? 'app instalado' : 'página do navegador'],
    ['Navegador', (navigator.userAgent.match(/(SamsungBrowser|Chrome|Firefox|Safari)\/[\d.]+/) || ['?'])[0]]
  ];
  $('sndinfo').innerHTML = info.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('') + SND.log.map(l => `<li class="muted">${esc(l)}</li>`).join('');
};
// Bip por dois caminhos: Web Audio e um arquivo WAV gerado na hora (<audio>).
const wavBeep = () => {
  const sr = 8000, n = sr * 0.6, b = new ArrayBuffer(44 + n * 2), d = new DataView(b);
  const w = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
  d.setUint32(24, sr, true); d.setUint32(28, sr * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) d.setInt16(44 + i * 2, Math.sin(2 * Math.PI * 660 * i / sr) * 12000, true);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
};
$('beep').onclick = async () => {
  try {
    const A = new (window.AudioContext || window.webkitAudioContext)();
    if (A.state !== 'running') await A.resume();
    const o = A.createOscillator(), g = A.createGain();
    o.frequency.value = 660; g.gain.value = .4; o.connect(g); g.connect(A.destination); o.start(); o.stop(A.currentTime + .5);
    slog('Bip 1 (Web Audio): estado ' + A.state);
  } catch (e) { slog('Bip 1 falhou: ' + e.message); }
  setTimeout(() => {
    const a = new Audio(wavBeep()); a.volume = 1;
    a.play().then(() => slog('Bip 2 (arquivo de áudio) tocando.')).catch(e => slog('Bip 2 bloqueado: ' + e.name));
  }, 800);
};
$('plain').onclick = () => {
  if (!WS) return slog('Sem voz neste navegador.');
  WS.cancel(); const u = new SpeechSynthesisUtterance('Teste de voz. Um, dois, três.'); u.lang = 'pt-BR';
  u.onstart = () => slog('Fala simples começou.'); u.onerror = e => slog('Fala simples erro: ' + e.error);
  u.onend = () => slog('Fala simples terminou.'); keep.length = 0; keep.push(u); WS.speak(u); slog('Fala simples enviada.');
};
document.querySelector('nav [data-v="set"]').addEventListener('click', () => { loadVoices(); renderSnd(); });

/* ---------------- início ---------------- */
showStats(); renderPath(); startChat(); kate(line('hello'), 'irony');
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
