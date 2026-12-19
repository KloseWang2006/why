(() => {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pair = value => Array.isArray(value) ? value : [value, value];
  const text = (value, tag='span', cls='') => { const [zh,en] = pair(value); return `<${tag}${cls ? ` class="${cls}"` : ''} data-zh="${escape(zh)}" data-en="${escape(en)}">${escape(zh)}</${tag}>`; };
  const tags = values => `<div class="tags">${values.map(v => text(v)).join('')}</div>`;
  const detailBody = values => `<div class="detail-body">${values.map(([zhTitle,enTitle,zh,en]) => `<div class="detail-item">${text([zhTitle,enTitle],'h4')}${text([zh,en],'p')}</div>`).join('')}</div>`;
  const disclosureHint = () => `<span class="disclosure-hint">${text(['展开详情','View details'],'span','details-open-label')}${text(['收起详情','Hide details'],'span','details-close-label')}</span>`;
  const detailSummary = () => `<summary><span>${text(['展开详情','View details'],'span','details-open-label')}${text(['收起详情','Hide details'],'span','details-close-label')}</span><span class="expand-icon" aria-hidden="true"></span></summary>`;
  const campusPhotos = photos => !photos?.length ? '' : `<details class="campus-gallery"><summary><span>${text([`查看照片 · ${photos.length} 张`, `View ${photos.length === 1 ? 'photo' : 'photos'} · ${photos.length}`], 'span', 'details-open-label')}${text(['收起照片', 'Hide photos'], 'span', 'details-close-label')}</span><span class="expand-icon" aria-hidden="true"></span></summary><div class="campus-gallery-photos${photos.length > 1 ? ' is-pair' : ''}">${photos.map(photo => `<figure class="campus-photo"><img src="${escape(photo.src)}" alt="${escape(photo.alt[0])}" data-alt-zh="${escape(photo.alt[0])}" data-alt-en="${escape(photo.alt[1])}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async">${text(photo.caption, 'figcaption')}</figure>`).join('')}</div></details>`;
  const motif = kind => kind === 'agents' ? '<div class="agent-motif" aria-hidden="true"><span class="agent-core">AI</span><span class="agent-node"></span><span class="agent-node"></span><span class="agent-node"></span></div>' : '<div class="interface-motif" aria-hidden="true"><span></span><span></span><span></span><i></i></div>';
  const c = window.portfolioContent;
  document.querySelector('#project-list').innerHTML = c.projects.map(p => `<article class="project-card reveal"><div class="project-visual ${p.motif}" aria-hidden="true"><div class="visual-meta"><span>${p.date}</span><span>WHY / ${p.motif === 'agents' ? 'AI' : 'GUI'}</span></div>${motif(p.motif)}${text(p.category,'span','visual-category')}</div><div class="project-info"><div class="project-topline"><time>${p.date}</time>${text(p.category)}</div>${text(p.title,'h3')}${text(p.subtitle,'p','project-subtitle')}${text(p.description,'p','project-description')}${tags(p.tags)}<details>${detailSummary()}${detailBody(p.details)}</details></div></article>`).join('');
  document.querySelector('#internship-list').innerHTML = c.internship.map(p => `<details class="experience-entry reveal"><summary>${text(p.category,'span','entry-category')}<div class="entry-title">${text(p.title,'h3')}${text(p.description,'p')}${disclosureHint()}</div><span class="expand-icon" aria-hidden="true"></span></summary>${detailBody(p.details)}</details>`).join('');
  document.querySelector('#competition-list').innerHTML = c.competitions.map(p => `<details class="competition-entry reveal"><summary><time>${p.date}</time><div>${text(p.title,'h3')}${tags(p.tags)}${disclosureHint()}</div>${text(p.award,'span','award')}<span class="expand-icon" aria-hidden="true"></span></summary>${detailBody(p.details)}</details>`).join('');
  const icons = {football:'<circle cx="16" cy="16" r="12"/><path d="m16 9 6 4-2 7h-8l-2-7 6-4Zm0-5v5m-11 4 5 0m2 7-4 6m12-6 4 6m-2-13 5 0"/>',camera:'<rect x="3" y="9" width="26" height="18" rx="3"/><path d="m9 9 3-5h8l3 5"/><circle cx="16" cy="18" r="6"/>'};
  document.querySelector('#campus-list').innerHTML = c.campus.map(p => `<article class="campus-card reveal"><div class="campus-topline">${text(p.label)}<svg viewBox="0 0 32 32" fill="none" stroke-width="1.2" aria-hidden="true">${icons[p.icon]}</svg></div>${text(p.title,'h3')}${text(p.role,'p','campus-role')}${text(p.text,'p')}${tags(p.tags)}${campusPhotos(p.photos)}</article>`).join('');

  let language = 'zh';
  try { if (localStorage.getItem('why-language') === 'en') language = 'en'; } catch {}
  const helmetButton = document.querySelector('.helmet-button');
  let helmetVisible = true;
  try { helmetVisible = localStorage.getItem('why-helmet') !== 'off'; } catch {}
  helmetButton.setAttribute('aria-pressed', String(helmetVisible));
  document.querySelector('.character-float').classList.toggle('helmet-on', helmetVisible);
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-nav');
  const languageButton = document.querySelector('.language-button');
  const themeButton = document.querySelector('.theme-toggle');
  function updateThemeLabel() {
    const dark = document.documentElement.dataset.theme !== 'light';
    const label = language === 'zh' ? (dark ? '切换为浅色模式' : '切换为深色模式') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f3f7fc' : '#060b19';
    try { localStorage.setItem('why-theme', theme); } catch {}
    updateThemeLabel();
  });
  document.querySelector('meta[name="theme-color"]').content = document.documentElement.dataset.theme === 'light' ? '#f3f7fc' : '#060b19';
  function updateActionLabels() {
    updateThemeLabel();
    const helmetOn = helmetButton.getAttribute('aria-pressed') === 'true';
    helmetButton.setAttribute('aria-label', language === 'zh' ? (helmetOn ? '取下头盔' : '戴上头盔') : (helmetOn ? 'Remove helmet' : 'Put on helmet'));
    helmetButton.title = helmetButton.getAttribute('aria-label');
    const buttonLabel = helmetButton.querySelector('span');
    buttonLabel.dataset.zh = helmetOn ? '取下' : '戴上';
    buttonLabel.dataset.en = helmetOn ? 'OPEN' : 'CLOSE';
    buttonLabel.textContent = buttonLabel.dataset[language];
    const menuOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', language === 'zh' ? (menuOpen ? '关闭菜单' : '打开菜单') : (menuOpen ? 'Close menu' : 'Open menu'));
  }
  function setLanguage(next) {
    language = next;
    const anchor = [...document.querySelectorAll('main > section')].find(section => section.getBoundingClientRect().bottom > 100);
    const offset = anchor?.getBoundingClientRect().top;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh]').forEach(el => { el.textContent = el.dataset[language].replace(/\\n/g, '\n'); });
    document.querySelectorAll('[data-alt-zh]').forEach(el => { el.alt = el.getAttribute(`data-alt-${language}`); });
    document.querySelectorAll('[data-aria-zh]').forEach(el => { el.setAttribute('aria-label', el.getAttribute(`data-aria-${language}`)); });
    languageButton.querySelector('.language-current').textContent = language === 'zh' ? '中' : 'EN';
    languageButton.querySelector('.language-next').textContent = language === 'zh' ? 'EN' : '中';
    languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换为中文');
    document.title = language === 'zh' ? '王浩源 · 保持好奇，继续探索' : 'Wang Haoyuan · Stay Curious';
    document.querySelector('meta[name="description"]').content = language === 'zh' ? '王浩源的个人作品集：华南理工大学人工智能本科生，记录项目实践、实习、数学建模与校园经历。' : 'Wang Haoyuan’s portfolio: an AI undergraduate at SCUT, exploring projects, an industry internship, mathematical modeling, and campus life.';
    updateActionLabels();
    try { localStorage.setItem('why-language', language); } catch {}
    if (anchor && window.scrollY > 0) {
      const delta = anchor.getBoundingClientRect().top - offset;
      const root = document.documentElement;
      const prior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollBy(0, delta);
      root.style.scrollBehavior = prior;
    }
  }
  languageButton.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
  setLanguage(language);
  document.querySelector('#year').textContent = new Date().getFullYear();
  const header = document.querySelector('.site-header');
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateHeader, {passive:true});
  updateHeader();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let revealObserver;
  function configureMotion() {
    document.documentElement.classList.toggle('motion', !reduced.matches);
    revealObserver?.disconnect();
    document.querySelectorAll('.reveal').forEach(el => el.classList.remove('pending'));
    if (!reduced.matches && 'IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.remove('pending'); revealObserver.unobserve(entry.target); }
      }), {threshold:.05, rootMargin:'0px 0px 30px 0px'});
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); revealObserver.observe(el); }
      });
    }
  }
  configureMotion();
  reduced.addEventListener('change', configureMotion);
  helmetButton.addEventListener('click', () => {
    const on = helmetButton.getAttribute('aria-pressed') !== 'true';
    helmetButton.setAttribute('aria-pressed', String(on));
    document.querySelector('.character-float').classList.toggle('helmet-on', on);
    try { localStorage.setItem('why-helmet', on ? 'on' : 'off'); } catch {}
    updateActionLabels();
    toast(on ? '玻璃罩已戴上' : '玻璃罩已取下', on ? 'Helmet on' : 'Helmet off');
    if (!reduced.matches) {
      helmetButton.animate([{transform:'scale(1)'},{transform:'scale(.82)'},{transform:'scale(1)'}], {duration:320,easing:'ease-out'});
      const wave = document.createElement('span');
      wave.className = 'button-wave'; wave.setAttribute('aria-hidden','true'); helmetButton.append(wave);
      const ripple = wave.animate([{transform:'scale(.9)',opacity:.9},{transform:'scale(2)',opacity:0}], {duration:550,easing:'ease-out'});
      ripple.finished.then(() => wave.remove(), () => wave.remove());
    }
  });
  function closeMenu(returnFocus=false) {
    menu.hidden = true; menuButton.setAttribute('aria-expanded','false'); updateActionLabels();
    if (returnFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menu.hidden = !open; menuButton.setAttribute('aria-expanded',String(open)); updateActionLabels();
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) closeMenu(true); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !menuButton.contains(e.target)) closeMenu(); });
  matchMedia('(min-width:821px)').addEventListener('change', e => { if(e.matches) closeMenu(); });
  let toastTimer;
  function toast(zh,en) { const el=document.querySelector('.toast'); el.textContent=language==='zh'?zh:en; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2600); }
  const fine = matchMedia('(pointer:fine)');
  const hero=document.querySelector('.hero'),ring=document.querySelector('.cursor-ring'),dot=document.querySelector('.cursor-dot');
  let targetX=0,targetY=0,ringX=0,ringY=0,actorX=0,actorY=0,frame=0,inside=false;
  function stopCursor(){inside=false;document.body.classList.remove('cursor-active');cancelAnimationFrame(frame);frame=0;hero.style.setProperty('--actor-x','0px');hero.style.setProperty('--actor-y','0px');hero.style.setProperty('--bg-x','0px');hero.style.setProperty('--bg-y','0px')}
  function cursorFrame(){
    if(!inside||reduced.matches||!fine.matches){stopCursor();return}
    ringX+=(targetX-ringX)*.4;ringY+=(targetY-ringY)*.4;
    ring.style.transform=`translate3d(${ringX-19}px,${ringY-19}px,0)`;
    actorX+=((targetX/innerWidth-.5)*12-actorX)*.07;
    actorY+=((targetY/innerHeight-.5)*7-actorY)*.07;
    hero.style.setProperty('--actor-x','0px');hero.style.setProperty('--actor-y','0px');
    hero.style.setProperty('--bg-x',`${-actorX*.5}px`);hero.style.setProperty('--bg-y',`${-actorY*.5}px`);
    frame=requestAnimationFrame(cursorFrame);
  }
  hero.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch')return;
    targetX=e.clientX;targetY=e.clientY;
    dot.style.transform=`translate3d(${targetX-2.5}px,${targetY-2.5}px,0)`;
    if(!inside){inside=true;ringX=targetX;ringY=targetY;document.body.classList.add('custom-cursor','cursor-active');frame=requestAnimationFrame(cursorFrame)}
  });
  // Coordinates are in the original 1024 × 1536 character image.
  // Standalone irises move inside fixed eye apertures; no baked-in eyelid texture.
  const character = document.querySelector('.character');
  const characterFloat = document.querySelector('.character-float');
  const irises = [...document.querySelectorAll('.gaze-iris')];
  const headMotion = window.createHeadMotion(character, document.querySelector('.head-motion-canvas'), document.querySelector('.face-gaze'));
  const eyeTexture = new Image();
  const irisSource = location.protocol === 'file:' && window.portfolioOfflineArt?.iris ? window.portfolioOfflineArt.iris : 'assets/iris.webp';
  eyeTexture.src = irisSource;
  if (location.protocol === 'file:') document.querySelectorAll('.gaze-iris image').forEach(image => image.setAttribute('href', irisSource));
  eyeTexture.addEventListener('load', () => { if (gazeTracking) requestGazeFrame(); });
  eyeTexture.addEventListener('error', resetGaze);
  let gazeX = 0, gazeY = 0, pointerX = 0, pointerY = 0;
  let gazeFrame = 0, gazeTracking = false, gazeLastTime = 0;
  function resetGaze() {
    cancelAnimationFrame(gazeFrame);
    gazeFrame = 0; gazeTracking = false; gazeX = 0; gazeY = 0; gazeLastTime = 0;
    characterFloat.classList.remove('gaze-active');
    irises.forEach(iris => iris.removeAttribute('transform'));
    headMotion?.reset();
  }
  function animateGaze(now) {
    gazeFrame = 0;
    if (!gazeTracking || reduced.matches || !fine.matches || document.hidden) { resetGaze(); return; }
    if (!eyeTexture.complete || !eyeTexture.naturalWidth) return;
    const rect = character.getBoundingClientRect();
    const scale = rect.width / 1024;
    const eyeY = rect.top + 256 * scale;
    if (!scale || eyeY < 0 || eyeY > innerHeight) { resetGaze(); return; }
    const eyeX = rect.left + 514 * scale;
    // Move only the complete iris sprite; eyelids and sclera stay fixed.
    // Smooth saturation avoids snapping to the corners; vertical travel is smaller.
    const aimX = Math.tanh((pointerX - eyeX) / Math.max(90, innerWidth * .18)) * 12;
    const aimY = Math.tanh((pointerY - eyeY) / Math.max(100, innerHeight * .23)) * 7;
    const elapsed = gazeLastTime ? Math.min(50, now - gazeLastTime) : 16.67;
    gazeLastTime = now;
    const ease = 1 - Math.exp(-elapsed / 100);
    gazeX += (aimX - gazeX) * ease;
    gazeY += (aimY - gazeY) * ease;
    irises.forEach(iris => iris.setAttribute('transform', `translate(${gazeX.toFixed(3)} ${gazeY.toFixed(3)})`));
    characterFloat.classList.add('gaze-active');
    const headMoving = headMotion?.update(aimX / 12, aimY / 7, elapsed);
    if (headMoving || Math.abs(aimX - gazeX) + Math.abs(aimY - gazeY) > .015) gazeFrame = requestAnimationFrame(animateGaze);
  }
  function requestGazeFrame() { if (!gazeFrame) { gazeLastTime = 0; gazeFrame = requestAnimationFrame(animateGaze); } }
  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !fine.matches || reduced.matches) { resetGaze(); return; }
    pointerX = e.clientX; pointerY = e.clientY; gazeTracking = true; requestGazeFrame();
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', resetGaze);
  window.addEventListener('blur', resetGaze);
  window.addEventListener('resize', resetGaze);
  window.addEventListener('scroll', () => { if (gazeTracking) requestGazeFrame(); }, {passive:true});
  document.addEventListener('visibilitychange', () => { if (document.hidden) resetGaze(); });
  reduced.addEventListener('change', resetGaze);
  fine.addEventListener('change', resetGaze);
  hero.addEventListener('pointerleave',stopCursor);
  window.addEventListener('blur',stopCursor);
  window.addEventListener('scroll',stopCursor,{passive:true});
  reduced.addEventListener('change',stopCursor);
  fine.addEventListener('change',stopCursor);
})();
