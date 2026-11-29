(function () {
  const C = window.WEDDING, A = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const strip = (svg) => svg.replace(/<\/?svg[^>]*>/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt || '')}" loading="lazy">`;

  /* ---------- text fields ---------- */
  $$('[data-f]').forEach((el) => {
    const v = el.dataset.f.split('.').reduce((o, k) => (o ? o[k] : ''), C);
    el.textContent = v || '';
  });
  document.title = `${C.groom} weds ${C.bride} | Wedding Invitation`;

  /* ---------- art injection ---------- */
  document.body.insertAdjacentHTML('afterbegin', A.defs);
  $('#entryPhoto').innerHTML = C.entryPhoto ? `<img src="${esc(C.entryPhoto)}" alt="The couple" onerror="this.parentNode.innerHTML=window.__entrySvg">` :
    `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice"><rect width="400" height="520" fill="#f4efe6"/>
      <g transform="translate(-60 40) scale(.52)">${strip(A.temple())}</g>
      <path d="M0 400Q200 360 400 400V520H0Z" fill="#c9c2b4"/>
      <g transform="translate(70 170) scale(1.2)">${strip(A.couple())}</g></svg>`;

  window.__entrySvg = `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice"><rect width="400" height="520" fill="#f4efe6"/><g transform="translate(70 170) scale(1.2)">${strip(A.couple())}</g></svg>`;
  for (let i = 0; i < 6; i++) $('#clouds').insertAdjacentHTML('beforeend', `<div class="cloud" style="top:${4 + i * 9}%;animation-duration:${70 + i * 18}s;animation-delay:-${i * 17}s">${A.cloud()}</div>`);
  $('#mountains').innerHTML = A.mountains();
  for (let i = 0; i < 5; i++) $('#birds').insertAdjacentHTML('beforeend', `<div style="position:absolute;top:${14 + (i % 3) * 7}%;left:0">${A.bird().replace('class="bird"', `class="bird" style="animation-duration:${16 + i * 3}s;animation-delay:-${i * 4}s;width:${20 + (i % 3) * 8}px"`)}</div>`);
  $('#heroTemple').innerHTML = A.temple();
  $('#heroHills').innerHTML = A.hills();
  $('#toran').innerHTML = A.toran(1600, 120, 40);
  $('#bellsL').innerHTML = A.bell() + A.bell() + A.bell();
  $('#bellsR').innerHTML = A.bell() + A.bell() + A.bell();

  $('#walkWrap').innerHTML = A.walkScene();
  $('#palaceArches').innerHTML = A.archRow(7);
  $('#lanterns').innerHTML = Array.from({ length: 5 }, A.lantern).join('');
  $('#lanternsSide').innerHTML = A.lantern() + A.lantern();

  $('#cardArch').innerHTML = A.archTop({ h: 170, scallops: 9 });
  $('#ganesh').innerHTML = A.ganesh();
  $('#blessings').innerHTML = C.blessingsFrom.map((t) => `<p class="bless rl">${esc(t)}</p>`).join('');
  $('#groomLineage').innerHTML = C.groomLineage.map((t) => `<p class="lineage rl">${esc(t)}</p>`).join('');
  $('#brideLineage').innerHTML = C.brideLineage.map((t) => `<p class="lineage rl">${esc(t)}</p>`).join('');
  $$('.mini-div').forEach((d) => (d.innerHTML = A.divider(d.classList.contains('sun') ? 'sun' : 'lotus')));

  // garden
  $('#gFar').innerHTML = A.mountains();
  let bridge = `<svg viewBox="0 0 1600 240" preserveAspectRatio="none"><rect y="40" width="1600" height="200" fill="url(#gStoneV)"/>`;
  for (let x = 0; x < 1600; x += 22) bridge += `<rect x="${x}" y="8" width="10" height="32" rx="3" fill="#f3d9a4" stroke="#b9853f" stroke-width=".8"/>`;
  bridge += `<rect y="0" width="1600" height="10" fill="#e9c98c"/><rect y="38" width="1600" height="10" fill="#d9a55b"/>`;
  for (let x = 0; x < 1600; x += 200) bridge += `<path d="M${x + 20} 240V150Q${x + 20} 80 ${x + 100} 70Q${x + 180} 80 ${x + 180} 150V240Z" fill="#9fc1b4" stroke="#b9853f" stroke-width="3"/><path d="M${x + 100} 70v-12" stroke="#b9853f" stroke-width="3"/>`;
  $('#gBridge').innerHTML = bridge + `</svg>`;
  $('#chL').innerHTML = A.chhatri();
  $('#chR').innerHTML = A.chhatri();
  $('#pkL').innerHTML = A.peacock(false);
  $('#pkR').innerHTML = A.peacock(true);
  $('#folBack').innerHTML = A.foliage(1600, 300, 3, 60);
  $('#folFront').innerHTML = A.foliage(1600, 500, 7, 170);

  // events
  $('#steps').innerHTML = A.steps();
  $('#eventGrid').innerHTML = C.events.map(A.eventCard).join('');

  // mandap & meet
  $('#mandapWrap').innerHTML = A.mandap();
  const fitMandap = () => $('#mandapSvg').setAttribute('preserveAspectRatio', innerWidth < innerHeight ? 'xMidYMax meet' : 'xMidYMax slice');
  fitMandap(); addEventListener('resize', fitMandap);
  $('#groomPic').innerHTML = C.groomPhoto ? img(C.groomPhoto, C.groom) : A.portrait('groom');
  $('#bridePic').innerHTML = C.bridePhoto ? img(C.bridePhoto, C.bride) : A.portrait('bride');
  $('#noteArch').innerHTML = A.archTop({ h: 110, scallops: 9 });
  $('#noteLotus').innerHTML = A.lotus(0.9);

  // gallery
  const pics = C.gallery.length ? C.gallery.map((s) => img(s)) : Array.from({ length: 8 }, (_, i) => A.galleryTile(i));
  $('#marquee').innerHTML = pics.concat(pics).map((p) => `<div>${p}</div>`).join('');
  $('#slider').innerHTML = pics.map((p, i) => `<div class="slide${i ? '' : ' on'}">${p}</div>`).join('') +
    `<div class="dots">${pics.map((_, i) => `<button type="button" aria-label="Photo ${i + 1}" class="${i ? '' : 'on'}"></button>`).join('')}</div>`;
  let cur = 0;
  const show = (n) => { const s = $$('.slide'), d = $$('.dots button'); s[cur].classList.remove('on'); d[cur].classList.remove('on'); cur = (n + s.length) % s.length; s[cur].classList.add('on'); d[cur].classList.add('on'); };
  $$('.dots button').forEach((b, i) => b.addEventListener('click', () => show(i)));
  setInterval(() => show(cur + 1), 4500);

  // venue + rsvp
  const q = encodeURIComponent(C.venue.mapQuery || C.venue.address);
  $('#mapFrame').src = `https://www.google.com/maps?q=${q}&output=embed`;
  $('#dirBtn').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $('#rsvpEvents').insertAdjacentHTML('beforeend', C.events.map((e) => `<label><input type="checkbox" name="ev" value="${esc(e.name)}" checked> ${esc(e.name)}</label>`).join(''));
  if (!C.rsvpWhatsApp) $('#rsvp').style.display = 'none';
  $('#rsvp').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const evs = fd.getAll('ev');
    const msg = `Namaste! RSVP for ${C.groom} & ${C.bride}'s wedding\nName: ${fd.get('name')}\nGuests: ${fd.get('guests')}\nAttending: ${evs.length ? evs.join(', ') : 'Unable to attend'}${fd.get('note') ? `\nBlessings: ${fd.get('note')}` : ''}`;
    window.open(`https://wa.me/${C.rsvpWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  // pond
  $('#pondTemple').innerHTML = A.temple();
  $('#pondChhatri').innerHTML = A.chhatri();
  $('#pondEle').innerHTML = A.elephant();
  $('#pondFolL').innerHTML = A.foliage(500, 600, 2, 50);
  $('#pondFolR').innerHTML = A.foliage(500, 600, 5, 50);
  $('#pondLotus').innerHTML = Array.from({ length: 14 }, (_, i) => `<g transform="translate(${40 + i * 70 + (i % 2) * 20} ${120 + (i % 3) * 28})">${A.lotus(0.8 + (i % 3) * 0.25)}</g>`).join('');

  /* ---------- painted image layers (fall back to the SVG art if an image is missing) ---------- */
  $$('.pic[data-src]').forEach((pic) => {
    const src = pic.dataset.src;
    pic.innerHTML = `<img class="bg" alt="" src="${src}"><div class="frame"><img class="fg" alt="" src="${src}"></div>`;
    const fg = pic.querySelector('.fg');
    fg.addEventListener('load', () => { if (!pic.classList.contains('keep')) pic.parentElement.classList.add('has-pic'); if (pic.classList.contains('hero-sky')) $('#hero').classList.add('sky-ok'); });
    fg.addEventListener('error', () => { pic.style.display = 'none'; });
  });
  const rt = new Image();
  rt.className = 'real-temple'; rt.alt = 'Shri Ram Janmabhoomi Mandir, Ayodhya';
  rt.onload = () => { $('#heroTemple').classList.add('real'); $('#heroTemple').appendChild(rt); ScrollTrigger.refresh(); };
  rt.src = C.templePhoto || 'images/ram-mandir.jpg';
  const eb = new Image(); eb.onload = () => $('#events').classList.add('banner-ok'); eb.onerror = () => { $('.events-banner').style.display = 'none'; }; eb.src = 'images/temple-path.jpg';

  /* ---------- countdown ---------- */
  const target = new Date(C.countdownTo).getTime();
  const pad = (n) => String(n).padStart(2, '0');
  function tick() {
    let d = Math.max(0, target - Date.now());
    if (!d) { $('#timer').innerHTML = '<p class="script" style="font-size:2.4rem">Shubh Vivah! We are married.</p>'; return; }
    const days = Math.floor(d / 864e5); d %= 864e5;
    $('#cdD').textContent = pad(days); $('#cdH').textContent = pad(Math.floor(d / 36e5));
    $('#cdM').textContent = pad(Math.floor((d % 36e5) / 6e4)); $('#cdS').textContent = pad(Math.floor((d % 6e4) / 1e3));
  }
  tick(); const cdTimer = setInterval(() => { tick(); if (target <= Date.now()) clearInterval(cdTimer); }, 1000);

  /* ---------- music ---------- */
  const audio = $('#bgm'), mute = $('#muteBtn');
  audio.src = C.music;
  audio.volume = 0;
  mute.addEventListener('click', () => {
    audio.muted = !audio.muted;
    if (!audio.muted && audio.paused) audio.play().catch(() => {});
    mute.classList.toggle('muted', audio.muted);
    mute.setAttribute('aria-label', audio.muted ? 'Unmute music' : 'Mute music');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause(); else if (entered && !audio.muted) audio.play().catch(() => {});
  });

  /* ---------- petals ---------- */
  const cv = $('#petals'), ctx = cv.getContext('2d');
  let petals = [], runPetals = false;
  function sizeCv() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
  sizeCv(); addEventListener('resize', sizeCv);
  const pc = ['#f2a7bb', '#e94f6e', '#f59e1b', '#f7b32b', '#f8c9d4'];
  for (let i = 0; i < (innerWidth < 700 ? 12 : 20); i++) petals.push({ x: Math.random(), y: Math.random(), s: 5 + Math.random() * 6, v: 0.0006 + Math.random() * 0.0008, r: Math.random() * 6, c: pc[i % 5], w: Math.random() * 6 });
  function drawPetals(t) {
    if (!runPetals) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    const k = devicePixelRatio;
    petals.forEach((p) => {
      p.y += p.v; if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      const x = (p.x + Math.sin(t / 1600 + p.w) * 0.02) * cv.width, y = p.y * cv.height;
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.r + t / 1400); ctx.globalAlpha = 0.75; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.s * k, p.s * 0.55 * k, 0, 0, 6.283); ctx.fill(); ctx.restore();
    });
    requestAnimationFrame(drawPetals);
  }

  /* ---------- animations ---------- */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const vh = () => window.innerHeight;

  // reveal lines
  gsap.set('.rl', { opacity: 0, y: 28 });
  ScrollTrigger.batch('.rl', { start: 'top 90%', onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'power2.out' }) });
  gsap.set('.event-card', { opacity: 0, y: 60, rotate: (i) => (i % 2 ? 3 : -3) });
  ScrollTrigger.batch('.event-card', { start: 'top 92%', onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, rotate: 0, duration: 1.1, stagger: 0.15, ease: 'back.out(1.4)' }) });

  // hero
  gsap.set('#heroTemple', { yPercent: 62 });
  gsap.set('#heroHills', { yPercent: 35 });
  gsap.set('.hero-names .nm, .hero-names em, .hero-names .hero-date, .hero-names .small-caps', { opacity: 0, y: 90 });
  gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=180%', scrub: 1, pin: true, anticipatePin: 1 } })
    .to('#heroTemple', { yPercent: 0, ease: 'none' }, 0)
    .to('#heroHills', { yPercent: 0, ease: 'none' }, 0.2)
    .to('.hero-names', { y: () => -vh() * 0.1, scale: 0.72, transformOrigin: '50% 0%', ease: 'none' }, 0)
    .to('#mountains', { yPercent: -18, ease: 'none' }, 0)
    .to('.scroll-cue, .hero-names .small-caps', { opacity: 0, duration: 0.1 }, 0);

  // couple walk + zoom into temple door
  const svg = $('#walkSvg'), coupleG = $('#walkCouple');
  const W0 = 1600, H0 = 1000, P = { x: 800, y: 545 };
  const walk = { t: 0, z: 0 };
  function renderWalk() {
    const t = walk.t, s = 1 - t * 0.82;
    coupleG.setAttribute('transform', `translate(${690 + 110 * (1 - s)} ${700 - 140 * t}) scale(${s})`);
    coupleG.style.opacity = t > 0.92 ? Math.max(0, 1 - (t - 0.92) / 0.08) : 1;
    const k = Math.pow(0.01, walk.z), w = W0 * k, h = H0 * k;
    svg.setAttribute('viewBox', `${P.x - P.x * k} ${P.y - P.y * k} ${w} ${h}`);
  }
  renderWalk();
  gsap.timeline({ scrollTrigger: { trigger: '#walk', start: 'top top', end: '+=320%', scrub: 1, pin: true, anticipatePin: 1 } })
    .to('.walk-caption', { opacity: 0, y: -40, duration: 0.15 }, 0.1)
    .to(walk, { t: 1, duration: 0.45, ease: 'none', onUpdate: renderWalk }, 0)
    .to(walk, { z: 1, duration: 0.4, ease: 'power1.in', onUpdate: renderWalk }, 0.35)
    .to('#flash', { opacity: 1, duration: 0.08 }, 0.7)
    .set('#palace', { opacity: 1 }, 0.78)
    .to('#flash', { opacity: 0, duration: 0.12 }, 0.78)
    .from('.palace-welcome', { opacity: 0, y: 40, duration: 0.12 }, 0.85)
    .to({}, { duration: 0.05 });

  // garden
  gsap.timeline({ scrollTrigger: { trigger: '#garden', start: 'top top', end: '+=160%', scrub: 1, pin: true, anticipatePin: 1 } })
    .from('.chhatri-l', { xPercent: -60, opacity: 0, duration: 0.3 }, 0)
    .from('.chhatri-r', { xPercent: 60, opacity: 0, duration: 0.3 }, 0)
    .from('.peacock-l, .peacock-r', { y: 60, opacity: 0, duration: 0.3 }, 0.1)
    .to('#gBridge, .chhatri-l, .chhatri-r, .peacock-l, .peacock-r', { y: () => -vh() * 0.25, duration: 0.6, ease: 'none' }, 0.4)
    .to('#folBack', { y: () => -vh() * 0.4, duration: 0.6, ease: 'none' }, 0.4)
    .to('#folFront', { y: () => -vh() * 0.75, duration: 0.6, ease: 'none' }, 0.4);

  // mandap
  gsap.timeline({ scrollTrigger: { trigger: '#mandap', start: 'top top', end: '+=200%', scrub: 1, pin: true, anticipatePin: 1 } })
    .to('#mandapSvg .curtain-l', { x: -260, duration: 0.4 }, 0)
    .to('#mandapSvg .curtain-r', { x: 260, duration: 0.4 }, 0)
    .to('#mandapWrap', { scale: 1.5, transformOrigin: '50% 70%', duration: 0.6, ease: 'power1.in' }, 0.2)
    .to('#mandapWrap', { opacity: 0.25, duration: 0.25 }, 0.6)
    .to('.mandap-title', { opacity: 1, duration: 0.25 }, 0.65)
    .from('.mandap-title h2', { letterSpacing: '0.4em', duration: 0.3 }, 0.65);

  // painted layers: zoom into the temple doors, reveal the garden, open the mandap
  gsap.timeline({ scrollTrigger: { trigger: '#walk', start: 'top top', end: '+=320%', scrub: 1 } })
    .fromTo('#walk > .pic .fg', { scale: 1 }, { scale: 3.4, transformOrigin: '61% 37%', ease: 'power1.in', duration: 0.75 }, 0)
    .fromTo('#palace .pic .fg', { scale: 1.25 }, { scale: 1, ease: 'none', duration: 0.25 }, 0.75);
  gsap.fromTo('#garden .pic .fg', { scale: 1.7, transformOrigin: '50% 28%' }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#garden', start: 'top top', end: '+=160%', scrub: 1 } });
  gsap.timeline({ scrollTrigger: { trigger: '#mandap', start: 'top top', end: '+=200%', scrub: 1 } })
    .fromTo('#mandap .pic .fg', { scale: 1 }, { scale: 1.6, transformOrigin: '50% 62%', duration: 0.6, ease: 'power1.in' }, 0.1)
    .to('#mandap .pic', { opacity: 0.22, duration: 0.25 }, 0.6);
  gsap.fromTo('#pond .pic .fg', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#pond', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // pond parallax + elephant
  gsap.from('#pondEle', { x: 120, opacity: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '#pond', start: 'top 75%' } });
  gsap.to('#pondEle', { y: -6, repeat: -1, yoyo: true, duration: 2.4, ease: 'sine.inOut' });
  gsap.from('#pondChhatri', { x: -80, opacity: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: '#pond', start: 'top 75%' } });
  gsap.to('#pondTemple', { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '#pond', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.steps', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '#events', start: 'top bottom', end: 'top top', scrub: true } });

  /* ---------- enter ---------- */
  let entered = false;
  $('#enterBtn').addEventListener('click', () => {
    if (entered) return; entered = true;
    audio.play().then(() => gsap.to(audio, { volume: 0.6, duration: 3 })).catch(() => {});
    mute.hidden = false;
    gsap.to('#entry', {
      opacity: 0, scale: 1.04, duration: 1.1, ease: 'power2.inOut', onComplete: () => {
        $('#entry').remove();
        document.body.classList.remove('locked');
        window.scrollTo(0, 0);
        ScrollTrigger.refresh();
      }
    });
    gsap.to('.hero-names .small-caps, .hero-names .nm, .hero-names em, .hero-names .hero-date', { opacity: 1, y: 0, duration: 1.4, stagger: 0.22, ease: 'power3.out', delay: 0.7 });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { runPetals = true; requestAnimationFrame(drawPetals); }
  });
})();
