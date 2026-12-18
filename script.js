(() => {
  'use strict';
  const SOCIAL_ICONS = {
    youtube:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-7.3 8.3L23 22h-6.6l-5.2-6.8L5.3 22H2l7.8-8.9L1.5 2h6.8l4.7 6.2L18.9 2Zm-2.3 18h1.8L7.5 3.8H5.6L16.6 20Z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M18.9 2H22l-7.3 8.3L23 22h-6.6l-5.2-6.8L5.3 22H2l7.8-8.9L1.5 2h6.8l4.7 6.2L18.9 2Zm-2.3 18h1.8L7.5 3.8H5.6L16.6 20Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2Zm0 1.8c-2.7 0-3 0-4 .1-.8 0-1.2.2-1.5.3-.4.1-.6.3-.9.6-.3.3-.5.5-.6.9-.1.3-.3.7-.3 1.5-.1 1-.1 1.3-.1 4s0 3 .1 4c0 .8.2 1.2.3 1.5.1.4.3.6.6.9.3.3.5.5.9.6.3.1.7.3 1.5.3 1 .1 1.3.1 4 .1s3 0 4-.1c.8 0 1.2-.2 1.5-.3.4-.1.6-.3.9-.6.3-.3.5-.5.6-.9.1-.3.3-.7.3-1.5.1-1 .1-1.3.1-4s0-3-.1-4c0-.8-.2-1.2-.3-1.5-.1-.4-.3-.6-.6-.9-.3-.3-.5-.5-.9-.6-.3-.1-.7-.3-1.5-.3-1-.1-1.3-.1-4-.1Zm0 3.1a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 1.8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.9 4.3 18.7 19c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-.9.5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.6 13 2 11.5c-1-.3-1-1 .2-1.5l18.3-7c.8-.3 1.6.2 1.4 1.3Z"/></svg>',
    website:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15 15 0 0 0-1-3.5A8 8 0 0 1 18.9 8ZM12 4c.7 1 1.3 2.4 1.6 4h-3.2C10.7 6.4 11.3 5 12 4ZM4.3 14a8 8 0 0 1 0-4h3.3a17 17 0 0 0 0 4H4.3Zm.8 2h3a15 15 0 0 0 1 3.5A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4-3.5A15 15 0 0 0 8.1 8Zm3.9 12c-.7-1-1.3-2.4-1.6-4h3.2c-.3 1.6-.9 3-1.6 4Zm2-6h-4a15 15 0 0 1 0-4h4a15 15 0 0 1 0 4Zm.9 5.5a15 15 0 0 0 1-3.5h3a8 8 0 0 1-4 3.5Zm1.4-5.5a17 17 0 0 0 0-4h3.3a8 8 0 0 1 0 4h-3.3Z"/></svg>',
      email:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm16.4 2H4.6l7.4 4.9L19.4 7ZM4 8.6V18h16V8.6l-8 5.3-8-5.3Z"/></svg>',
  };
  const qs = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Все надписи сайта берутся из SITE.texts в data.js.
  const TEXTS = SITE.texts || {};
  const fillSite = (value) => String(value ?? '')
    .replace(/\{name\}/g, SITE.name)
    .replace(/\{role\}/g, SITE.role || '');
  const text = (key, fallback = '') => fillSite(TEXTS[key] != null ? TEXTS[key] : fallback);
  const safeUrl = (s) => /^(javascript|data|vbscript):/i.test(String(s).trim()) ? '#' : String(s || '#');
  // Служебные разделы Instagram: они не имя профиля, поэтому показываем обычную ссылку.
  const IG_RESERVED = new Set(['p', 'reel', 'reels', 'tv', 'stories', 'explore', 'accounts', 'direct']);
  const igMention = (user) => `<a class="text-link text-mention" href="https://www.instagram.com/${encodeURIComponent(user)}/" target="_blank" rel="noopener noreferrer">@${esc(user)}</a>`;
  // Ссылки внутри текста: адрес Instagram превращается в @nickname, остальные адреса — в кликабельный текст.
  const linkify = (text) => {
    const chunks = [];
    const hold = (html) => { chunks.push(html); return '\u0001' + (chunks.length - 1) + '\u0001'; };
    let s = String(text ?? '');
    // 1. Instagram: ссылка на профиль -> @nickname, ссылка на пост/рилс -> обычная ссылка.
    s = s.replace(/https?:\/\/(?:www\.)?instagram\.com\/[^\s]+/gi, (m) => {
      const clean = m.replace(/[.,;:!?)]+$/, '');
      const tail = m.slice(clean.length);
      const user = (clean.match(/^https?:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]+)/i) || [])[1];
      if (!user || IG_RESERVED.has(user.toLowerCase())) {
        return hold(`<a class="text-link" href="${esc(safeUrl(clean))}" target="_blank" rel="noopener noreferrer">${esc(clean)}</a>`) + tail;
      }
      return hold(igMention(user)) + tail;
    });
    // 2. Любые другие адреса.
    s = s.replace(/https?:\/\/[^\s<>"']+/gi, (m) => {
      const clean = m.replace(/[.,;:!?)]+$/, '');
      const tail = m.slice(clean.length);
      return hold(`<a class="text-link" href="${esc(safeUrl(clean))}" target="_blank" rel="noopener noreferrer">${esc(clean)}</a>`) + tail;
    });
    // 3. @nickname без адреса — тоже ссылка на профиль Instagram.
    s = s.replace(/(^|[\s(])@([A-Za-z0-9._]{2,30})/g, (m, pre, user) => pre + hold(igMention(user)));
    s = esc(s);
    return s.replace(/\u0001(\d+)\u0001/g, (_, i) => chunks[Number(i)]);
  };
  const link = (p) => 'project.html?id=' + encodeURIComponent(p.id);
  const frameSrc = (f) => typeof f === 'string' ? f : f.src;
  // Уменьшенная копия для ячеек сетки; может отсутствовать.
  const frameThumb = (f) => typeof f === 'object' && f.thumb ? f.thumb : null;
  // Самая полная версия кадра: оптимизированный 4K, исходный 4K или сам файл.
  const originalSrc = f => safeUrl(typeof f === 'object' ? (f.full || f.original || f.src) : f);
  // Пропорции: число, '16:9', '16 / 9', '3840x1600' или 'original' / 'auto'.
  const parseRatio = value => {
    if (typeof value === 'number') return Number.isFinite(value) && value > 0 ? value : 0;
    const s = String(value ?? '').trim().replace(',', '.');
    if (!s) return 0;
    const parts = s.match(/^(\d+(?:\.\d+)?)\s*[x×/]\s*(\d+(?:\.\d+)?)$/i)
      || s.match(/^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)$/);
    if (parts) {
      const w = Number(parts[1]), h = Number(parts[2]);
      return w > 0 && h > 0 ? w / h : 0;
    }
    const n = Number(s);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  // 'original' / 'auto' — вписать кадр по его собственным пропорциям без обрезки.
  const isOriginalRatio = value => /^(original|auto|natural|оригинал|оригинальный)$/i.test(String(value ?? '').trim());
  // Формат верхнего блока: firstFrameRatio проекта или ratio у первого кадра.
  const firstFrameRatioOf = project => {
    const first = project && Array.isArray(project.frames) ? project.frames[0] : null;
    return first && typeof first === 'object' && first.ratio != null
      ? first.ratio
      : project && project.firstFrameRatio;
  };

  // —— Порядок работ в сетке: необязательное поле position в projects.js. ——
  // position: 1 — проект первым, position: 3 — третьим; без поля — обычный порядок.
  function orderProjects(list) {
    const items = (Array.isArray(list) ? list : []).map((project, index) => ({ project, index }));
    const isPlaced = ({ project }) => {
      const value = project && project.position;
      if (value === null || value === undefined || value === '') return false;
      return Number.isFinite(Number(value));
    };
    const placed = items.filter(isPlaced);
    const placedIndexes = new Set(placed.map(item => item.index));
    const rest = items.filter(item => !placedIndexes.has(item.index));
    placed.sort((a, b) => {
      const pa = Number(a.project.position), pb = Number(b.project.position);
      if (pa !== pb) return pa - pb;
      return b.index - a.index; // одинаковые позиции — в исходном порядке
    });
    const result = rest.slice();
    placed.forEach(({ project }) => {
      const slot = Math.max(0, Math.min(result.length, Math.round(Number(project.position)) - 1));
      result.splice(slot, 0, { project });
    });
    return result.map(item => item.project);
  }
  SITE.projects = orderProjects(SITE.projects);

  // —— Плавное появление страницы и затемнение при переходе. ——
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Длительность берётся из CSS-переменной --page-fade, чтобы настройка была в одном месте.
  function fadeDuration() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--page-fade').trim();
    const value = parseFloat(raw);
    if (!value) return 280;
    return /ms$/i.test(raw) ? value : value * 1000;
  }
  function initPageFade() {
    const body = document.body;
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      body.classList.add('is-page-ready');
    };
    // Без класса js (скрипт отключён) страница сразу видна — CSS её не скрывает.
    if (!document.documentElement.classList.contains('js')) {
      body.classList.add('is-page-ready');
      return;
    }
    // Показываем после готовности шрифтов, но не позже 700 мс: без зависаний.
    setTimeout(reveal, 700);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reveal, reveal);
    else reveal();
    // Возврат из кэша браузера (кнопка «назад»): страница снова видима.
    window.addEventListener('pageshow', () => {
      reveal();
      body.classList.remove('is-page-leaving');
    });
    document.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || a.target || a.hasAttribute('download') || a.dataset.noFade != null) return;
      let url;
      try { url = new URL(a.href, location.href); } catch (_) { return; }
      if (url.origin !== location.origin) return; // mailto:, внешние сайты — как обычно
      if (url.pathname === location.pathname && url.search === location.search) return; // якорь на этой странице
      if (reducedMotion.matches) return;
      e.preventDefault();
      body.classList.add('is-page-leaving');
      setTimeout(() => { location.href = url.href; }, fadeDuration());
    });
  }
  initPageFade();

  // —— Очередь фоновых загрузок: два файла параллельно — прогрев идёт вдвое
  // быстрее, но канал не замиляется десятками запросов. Срочные файлы ставятся
  // в начало, а фоновые загрузки прерываются, как только нужен кадр на экране. ——
  const queued = new Set(), queueOrder = [], queueLoaders = new Set();
  let fullPaused = false;
  // Однопиксельный GIF: подмена src на него мгновенно отменяет идущую загрузку.
  const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const absoluteUrl = u => { try { return new URL(u, location.href).href; } catch (_) { return u; } };
  function enqueueOriginal(url, high = false) {
    if (!url || url === '#') return;
    const abs = absoluteUrl(url);
    if (queued.has(abs)) return;
    queued.add(abs);
    if (high) queueOrder.unshift(abs); else queueOrder.push(abs);
    pumpQueue();
  }
  function pumpQueue() {
    if (fullPaused) return;
    while (queueLoaders.size < 2 && queueOrder.length) {
      const abs = queueOrder.shift(), im = new Image();
      queueLoaders.add(im);
      im.onload = im.onerror = () => { queueLoaders.delete(im); setTimeout(pumpQueue, 120); };
      im.src = abs;
    }
  }
  function stopQueue() {
    // Прерывает фоновые загрузки: весь канал нужен кадру на экране.
    // src подменяется на крошечный data-URI — смена адреса отменяет запрос,
    // а сама подмена ошибок в консоли не создаёт.
    if (!queueLoaders.size) return;
    const back = [];
    queueLoaders.forEach(im => { back.push(im.src); im.onload = im.onerror = null; im.src = BLANK_IMAGE; });
    queueLoaders.clear();
    queueOrder.unshift(...back);
  }
  // —— Прогрев сайта в фоне: пока вы на сайте, копии кадров догружаются —
  // любая страница и полный экран открываются мгновенно. Проекты обрабатываются
  // по очереди, кадр за кадром: сначала лёгкие копии галереи, затем полная 4K.
  // Текущий проект прогревается первым (сразу полные версии). На сенсорных
  // экранах прогрев ограничен текущим проектом, чтобы не съедать мобильный
  // трафик; при экономии трафика и на медленных сетях (2G) отключён. ——
  let warmStarted = false;
  function warmAllProjects(currentId) {
    if (warmStarted) return; warmStarted = true;
    const touch = matchMedia('(pointer: coarse)').matches;
    const connection = navigator.connection;
    if (connection && (connection.saveData || /2g/i.test(connection.effectiveType || ''))) return;
    SITE.projects
      .filter(p => !touch || p.id === currentId)
      .forEach(p => {
        const isCurrent = p.id === currentId;
        (p.frames || []).forEach(f => {
          if (isCurrent) {
            // Кадры текущего проекта уже на экране: догружаем только полные 4K.
            enqueueOriginal(originalSrc(f));
          } else {
            const thumb = frameThumb(f);
            if (thumb) enqueueOriginal(thumb);
            enqueueOriginal(frameSrc(f));
            enqueueOriginal(originalSrc(f));
          }
        });
        if (!isCurrent) (p.comparison?.frames || []).forEach(step => { if (step && step.src) enqueueOriginal(step.src); });
      });
    pumpQueue();
  }
  function scheduleWarm(currentId) {
    // Прогрев стартует через 1,2 секунды после загрузки страницы: сначала
    // показывается сама страница, и только потом фоновые загрузки.
    const start = () => setTimeout(() => warmAllProjects(currentId), 1200);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }
  function initLightbox(frames, projectTitle) {
    const viewer = document.createElement('dialog');
    viewer.className = 'lightbox';
    viewer.tabIndex = -1;
    viewer.setAttribute('aria-label', 'Полноэкранный просмотр кадров — ' + projectTitle);
    const arrow = '<svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true"><path d="m15 4-8 8 8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    viewer.innerHTML = `<div class="lightbox-stage" aria-label="Изображение: колесо или двойной щелчок для увеличения, перетаскивание для перемещения"></div><div class="lightbox-zoom" role="group" aria-label="Масштаб изображения"><button class="zoom-out" type="button" aria-label="Уменьшить (−)" title="Уменьшить (−)">−</button><output class="zoom-level" aria-label="Масштаб относительно вписанного кадра" aria-live="polite">1×</output><button class="zoom-in" type="button" aria-label="Увеличить (+)" title="Увеличить (+)">+</button><button class="zoom-fit" type="button" aria-label="Сбросить масштаб (0)" title="Сбросить масштаб (0)"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.8 7M4 4v6h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><p class="lightbox-hint" aria-hidden="true"><span>${esc(text('lightboxHint', 'Используйте колёсико мыши для приближения'))}</span></p><p class="lightbox-message" role="status" hidden></p><button class="lightbox-button lightbox-close" type="button" aria-label="Закрыть просмотр (Esc)"><svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><button class="lightbox-button lightbox-prev" type="button" aria-label="Предыдущий кадр">${arrow}</button><button class="lightbox-button lightbox-next" type="button" aria-label="Следующий кадр">${arrow}</button><span class="visually-hidden lightbox-announcement" role="status" aria-live="polite"></span>`;
    document.body.append(viewer);
    const stage = viewer.querySelector('.lightbox-stage');
    const message = viewer.querySelector('.lightbox-message');
    const closeButton = viewer.querySelector('.lightbox-close');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    // Телефон в портретной и в горизонтальной ориентации: в последнем случае
    // ширина экрана больше 700 px, поэтому одного медиазапроса по ширине мало.
    const mobileViewer = matchMedia('(max-width: 700px), (hover: none) and (pointer: coarse)');
    // Телефон повёрнут горизонтально: в этом случае кадр должен заполнить
    // экран по ширине, даже если сверху видна адресная панель браузера.
    const landscapeViewport = matchMedia('(orientation: landscape)');
    let active = 0, requestId = 0, currentImage = null, opener = null;
    let savedOverflow = '', savedHtmlOverflow = '', savedHtmlGutter = '', ownedFullscreen = false;
    const zoomIn = viewer.querySelector('.zoom-in');
    const zoomOut = viewer.querySelector('.zoom-out');
    const zoomFit = viewer.querySelector('.zoom-fit');
    const zoomLevel = viewer.querySelector('.zoom-level');
    const hint = viewer.querySelector('.lightbox-hint');
    const previousButton = viewer.querySelector('.lightbox-prev');
    const nextButton = viewer.querySelector('.lightbox-next');
    // Подсказка про приближение видна 1,5 секунды.
    const hintDuration = 1500;
    let hintTimer = null, hintAllowed = false;
    if (matchMedia('(pointer: coarse)').matches) hint.querySelector('span').textContent = text('lightboxHintTouch', 'Разведите два пальца, чтобы приблизить кадр');
    function hideHint(immediate = false) {
      clearTimeout(hintTimer); hintTimer = null; hintAllowed = false;
      hint.classList.toggle('is-instant', immediate);
      hint.classList.remove('is-visible'); hint.setAttribute('aria-hidden', 'true');
    }
    // Фокус показываем только при намеренной навигации клавишей Tab.
    viewer.addEventListener('pointerdown', () => viewer.classList.remove('is-keyboard-navigation'), {capture:true});
    function showHint() {
      if (!hintAllowed || !viewer.open) return;
      hint.classList.remove('is-instant');
      // Отдельное измерение запускает короткий переход даже при повторном открытии.
      void hint.offsetWidth;
      hint.classList.add('is-visible'); hint.setAttribute('aria-hidden', 'false');
      hintTimer = setTimeout(()=>hideHint(), hintDuration);
    }
    function positionViewerUI(box) {
      const left = Math.max(box.left, box.left+box.width/2-fittedW*scale/2+panX);
      const right = Math.min(box.right, box.left+box.width/2+fittedW*scale/2+panX);
      const top = Math.max(box.top, box.top+box.height/2-fittedH*scale/2+panY);
      previousButton.style.left = Math.max(32,left/2)+'px';
      nextButton.style.right = Math.max(32,(viewer.clientWidth-right)/2)+'px';
      previousButton.style.setProperty('--navigation-width', Math.min(88,Math.max(48,left-16))+'px');
      nextButton.style.setProperty('--navigation-width', Math.min(88,Math.max(48,viewer.clientWidth-right-16))+'px');
      // На телефоне вертикальный кадр получает подсказку в чёрном поле над
      // картинкой — её положение задаёт CSS, а не край изображения.
      if (mobileViewer.matches && viewer.classList.contains('is-portrait')) {
        hint.style.removeProperty('left');
        hint.style.removeProperty('top');
        hint.style.removeProperty('width');
        return;
      }
      // Используем фактический прямоугольник отрисованного изображения, а не
      // повторяем расчёт: дробные CSS-размеры могут округляться иначе у двух слоёв.
      const imageBox = currentImage.getBoundingClientRect();
      const viewerBox = viewer.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      const pixel = 1 / pixelRatio;
      const visibleLeft = Math.max(box.left, imageBox.left);
      const visibleRight = Math.min(box.right, imageBox.right);
      const visibleTop = Math.max(box.top, imageBox.top);
      // Выходим на один физический пиксель за край: сглаживание границы кадра
      // не оставляет незатемнённую щель при zoom 80–200% и дробном DPI.
      const hintLeft = Math.floor(visibleLeft * pixelRatio) / pixelRatio - pixel;
      const hintRight = Math.ceil(visibleRight * pixelRatio) / pixelRatio + pixel;
      const hintTop = Math.floor(visibleTop * pixelRatio) / pixelRatio - pixel;
      Object.assign(hint.style, {
        left:(hintLeft-viewerBox.left)+'px',
        top:(hintTop-viewerBox.top)+'px',
        width:Math.max(0,hintRight-hintLeft)+'px',
      });
    }
    let scale = 1, panX = 0, panY = 0, fittedW = 0, fittedH = 0;
    let imageOverflows = false;
    let loadingFrame = false, pinch = null, moved = false, lastTap = null;
    const pointers = new Map();
    const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
    // Диалог следует за видимой частью экрана: когда адресная панель
    // браузера прячется или появляется, внизу не остаётся полоса страницы.
    function syncViewerBox() {
      if (!viewer.open) return;
      const vv = window.visualViewport;
      const width = vv ? vv.width : window.innerWidth;
      const height = vv ? vv.height : window.innerHeight;
      Object.assign(viewer.style, {
        left: (vv ? vv.offsetLeft : 0) + 'px',
        top: (vv ? vv.offsetTop : 0) + 'px',
        width: width + 'px',
        height: height + 'px'
      });
    }
    function paintZoom() {
      const ready = !!currentImage && !loadingFrame;
      zoomIn.disabled = !ready || scale >= 6;
      zoomOut.disabled = !ready || scale <= 1;
      zoomFit.disabled = !ready;
      zoomLevel.textContent = Number(scale.toFixed(1)) + '×';
      if (!ready) {
        imageOverflows = false;
        stage.classList.remove('is-zoomed');
        return;
      }
      const box = stage.getBoundingClientRect();
      // На телефоне в горизонтальной ориентации горизонтальный кадр заполняет
      // экран по ширине (cover). Вертикальный кадр по-прежнему вписывается
      // целиком, иначе от него осталась бы только средняя полоса.
      const fill = mobileViewer.matches && landscapeViewport.matches &&
        currentImage.naturalWidth >= currentImage.naturalHeight;
      const fit = fill
        ? Math.max(box.width / currentImage.naturalWidth, box.height / currentImage.naturalHeight)
        : Math.min(box.width / currentImage.naturalWidth, box.height / currentImage.naturalHeight);
      fittedW = currentImage.naturalWidth * fit;
      fittedH = currentImage.naturalHeight * fit;
      const maxX = Math.max(0, (fittedW * scale - box.width) / 2);
      const maxY = Math.max(0, (fittedH * scale - box.height) / 2);
      panX = clamp(panX, -maxX, maxX); panY = clamp(panY, -maxY, maxY);
      imageOverflows = fittedW * scale > box.width + 0.5 || fittedH * scale > box.height + 0.5;
      stage.classList.toggle('is-zoomed', imageOverflows);
      Object.assign(currentImage.style, {width:fittedW+'px',height:fittedH+'px',transform:`translate(-50%, -50%) translate(${panX}px, ${panY}px) scale(${scale})`});
      positionViewerUI(box);
    }
    function clearGesture() {
      pointers.clear(); pinch = null; lastTap = null;
      stage.classList.remove('is-dragging');
    }
    function resetZoom() {
      scale = 1; panX = 0; panY = 0;
      clearGesture(); paintZoom();
    }
    function zoomTo(value, clientX, clientY) {
      hideHint();
      if (!currentImage || loadingFrame) return;
      currentImage.getAnimations().forEach(a=>a.cancel());
      const next = clamp(value, 1, 6), ratio = next / scale;
      const r = stage.getBoundingClientRect();
      const x = clientX == null ? 0 : clientX - r.left - r.width/2;
      const y = clientY == null ? 0 : clientY - r.top - r.height/2;
      panX = x - (x-panX)*ratio; panY = y - (y-panY)*ratio;
      scale = next; if (scale === 1) panX = panY = 0;
      paintZoom();
    }
    zoomIn.addEventListener('click',()=>zoomTo(scale*1.5));
    zoomOut.addEventListener('click',()=>zoomTo(scale/1.5));
    zoomFit.addEventListener('click',()=>{hideHint();resetZoom();});
    stage.addEventListener('wheel',e=>{
      e.preventDefault(); hideHint(); zoomTo(scale * Math.exp(-e.deltaY * (e.deltaMode===1 ? 0.04 : 0.002)),e.clientX,e.clientY);
    },{passive:false});
    stage.addEventListener('dblclick',e=>{
      e.preventDefault(); zoomTo(scale>1.001 ? 1 : 2,e.clientX,e.clientY);
    });
    function pointerDistance() {
      const [a,b] = [...pointers.values()];
      return {distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    }
    stage.addEventListener('pointerdown',e=>{
      if (!currentImage || loadingFrame || (e.pointerType==='mouse' && e.button!==0)) return;
      e.preventDefault(); stage.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pointers.size===1) moved=false;
      if(pointers.size>=2) {pinch=pointerDistance();moved=true;lastTap=null;}
      if(imageOverflows) stage.classList.add('is-dragging');
    });
    stage.addEventListener('pointermove',e=>{
      const previous = pointers.get(e.pointerId); if(!previous) return;
      const dx = e.clientX-previous.x, dy = e.clientY-previous.y;
      if(Math.abs(dx)+Math.abs(dy)>2) moved=true;
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pointers.size>=2){
        const next=pointerDistance();
        if(pinch && pinch.distance>0){
          zoomTo(scale*next.distance/pinch.distance,pinch.x,pinch.y);
          panX+=next.x-pinch.x;panY+=next.y-pinch.y;paintZoom();
        }
        pinch=next;
      } else if(imageOverflows){panX+=dx;panY+=dy;paintZoom();}
    });
    function endPointer(e){
      if(!pointers.has(e.pointerId))return;
      pointers.delete(e.pointerId);pinch=null;
      if(e.type==='pointerup' && e.pointerType==='touch' && !moved && pointers.size===0){
        const now=performance.now();
        if(lastTap && now-lastTap.time<300 && Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<32){
          zoomTo(scale>1.001 ? 1 : 2,e.clientX,e.clientY);lastTap=null;
        }else lastTap={time:now,x:e.clientX,y:e.clientY};
      }
      if(!pointers.size) stage.classList.remove('is-dragging');
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,endPointer));
    stage.addEventListener('dragstart',e=>e.preventDefault());
    new ResizeObserver(()=>{if(viewer.open)paintZoom();}).observe(stage);
    function refreshViewer() {
      if (!viewer.open) return;
      syncViewerBox();
      paintZoom();
    }
    window.addEventListener('resize', refreshViewer);
    window.visualViewport?.addEventListener('resize', refreshViewer);
    window.visualViewport?.addEventListener('scroll', refreshViewer);
    function watchPixelRatio() {
      const resolution = matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
      resolution.addEventListener('change', () => {
        if (viewer.open) paintZoom();
        watchPixelRatio();
      }, {once:true});
    }
    watchPixelRatio();
    paintZoom();
    // Лёгкая версия для мгновенного показа: только когда у кадра есть более тяжёлый оригинал.
    const quickSrc = f => typeof f === 'object' && (f.full || f.original) ? safeUrl(f.src) : null;

    async function showFrame(index, direction = 0, firstOpen = false) {
      hideHint(firstOpen); hintAllowed = firstOpen;
      loadingFrame = true; resetZoom();
      active = (index + frames.length) % frames.length;
      const token = ++requestId, frame = frames[active], im = new Image();
      im.className = 'lightbox-image';
      im.alt = typeof frame === 'object' && frame.alt ? frame.alt : projectTitle + ' — кадр ' + (active+1);
      // Канал целиком кадру на экране: фоновая загрузка прерывается.
      stopQueue(); fullPaused = true;
      // Сначала мгновенно показывается лёгкая версия кадра, затем в фоне
      // загружается оригинал — без ресайза, перекодирования и фильтров.
      const quick = quickSrc(frame), full = originalSrc(frame);
      im.src = quick || full;
      // Пока кадр декодируется, никакой таблички «Загрузка кадра…» нет:
      // остаётся только чёрный фон или предыдущий кадр.
      message.hidden = true;
      try { await im.decode(); }
      catch (_) {
        if (token !== requestId || !viewer.open) return;
        fullPaused = false; pumpQueue();
        stage.replaceChildren(); currentImage = null; loadingFrame = false; paintZoom();
        viewer.classList.remove('is-portrait', 'is-landscape');
        message.textContent = 'Не удалось загрузить кадр. Проверьте путь к оригинальному файлу.';
        return;
      }
      if (token !== requestId || !viewer.open) return;
      message.hidden = true;
      // Формат кадра задаёт, где показать подсказку и какую панель оставить.
      viewer.classList.toggle('is-portrait', im.naturalHeight > im.naturalWidth);
      viewer.classList.toggle('is-landscape', im.naturalHeight <= im.naturalWidth);
      const oldImage = currentImage;
      [...stage.children].forEach(e => {if(e !== oldImage) e.remove();});
      if (oldImage) oldImage.getAnimations().forEach(a=>a.cancel());
      stage.append(im); currentImage = im; im.draggable = false; loadingFrame = false; paintZoom();
      showHint();
      const duration = reducedMotion.matches ? 0 : 160;
      if (duration) {
        im.animate([{opacity:0},{opacity:1}],{duration,easing:'ease-out'});
        if (oldImage) {
          const exit = oldImage.animate([{opacity:1},{opacity:0}],{duration,easing:'ease-out'});
          exit.finished.then(()=>oldImage.remove()).catch(()=>{});
        }
      } else if(oldImage) oldImage.remove();
      viewer.querySelector('.lightbox-announcement').textContent = `Кадр ${active+1} из ${frames.length}`;
      if (quick && quick !== full) {
        // Оригинал догружается вне очереди (канал уже освобождён), очередь ждёт.
        const hi = new Image(); hi.src = full;
        const done = () => { fullPaused = false; pumpQueue(); };
        hi.decode().then(() => {
          done();
          if (token !== requestId || !viewer.open || currentImage !== im) return;
          im.src = full; // тот же размер на экране, но полное разрешение кадра
          paintZoom();
        }).catch(done);
      } else {
        fullPaused = false; pumpQueue();
      }
    }
    function closeViewer() {
      if (!viewer.open) return;
      ++requestId; hideHint(true);
      // Браузер возвращает фокус кадру после Esc: не рисуем рамку поверх изображения.
      opener?.classList.add('is-viewer-return');
      viewer.close();
      document.body.style.overflow = savedOverflow;
      document.documentElement.style.overflow = savedHtmlOverflow;
      document.documentElement.style.scrollbarGutter = savedHtmlGutter;
      stage.replaceChildren(); currentImage = null; loadingFrame = false; resetZoom();
      viewer.classList.remove('is-portrait', 'is-landscape');
      message.hidden = true;
      const shouldExit = document.fullscreenElement === viewer;
      ownedFullscreen = false;
      if (shouldExit) document.exitFullscreen().catch(()=>{});
      opener?.focus({preventScroll:true});
    }
    function openViewer(index, button) {
      opener = button; savedOverflow = document.body.style.overflow;
      savedHtmlOverflow = document.documentElement.style.overflow;
      savedHtmlGutter = document.documentElement.style.scrollbarGutter;
      viewer.classList.remove('is-keyboard-navigation');
      viewer.showModal(); document.body.style.overflow = 'hidden';
      // Полоса прокрутки страницы не должна оставаться сбоку от просмотрщика.
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.scrollbarGutter = 'auto';
      syncViewerBox();
      // Не фокусируем крестик: клавиши не должны включать его подсветку.
      viewer.focus({preventScroll:true});
      viewer.querySelector('.lightbox-prev').hidden = frames.length < 2;
      viewer.querySelector('.lightbox-next').hidden = frames.length < 2;
      showFrame(index, 0, true);
      // Настоящий полноэкранный режим, если браузер разрешает. Иначе — на всё окно.
      if (viewer.requestFullscreen && document.fullscreenEnabled) {
        viewer.requestFullscreen().then(()=>{
          if (viewer.open) ownedFullscreen = true;
          else if(document.fullscreenElement === viewer) document.exitFullscreen().catch(()=>{});
        }).catch(()=>{});
      }
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Tab') document.querySelectorAll('.still-open.is-viewer-return').forEach(button => button.classList.remove('is-viewer-return'));
    }, {capture:true});
    document.querySelectorAll('.still-open').forEach(button=>button.addEventListener('click',()=>openViewer(Number(button.dataset.frameIndex),button)));
    // Наведение на кадр ставит его оригинал в начало очереди загрузки: к моменту
    // клика файл обычно уже скачан и полный экран открывается мгновенно.
    // Случайный пролет мыши над сеткой загрузок не вызывает.
    let hoverTimer = null, hoverCandidate = null;
    document.querySelectorAll('.still-open').forEach(button=>{
      button.addEventListener('pointerenter',e=>{
        if (e.pointerType !== 'mouse') return;
        const f = frames[Number(button.dataset.frameIndex)];
        if (!f) return;
        hoverCandidate = originalSrc(f);
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(()=>enqueueOriginal(hoverCandidate, true), 150);
      });
      button.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
    });
    closeButton.addEventListener('click',closeViewer);
    viewer.querySelector('.lightbox-prev').addEventListener('click',()=>showFrame(active-1,-1));
    viewer.querySelector('.lightbox-next').addEventListener('click',()=>showFrame(active+1,1));
    viewer.addEventListener('cancel',e=>{e.preventDefault();closeViewer();});
    document.addEventListener('keydown',e=>{
      if (!viewer.open) return;
      if(e.key==='Tab') {
        viewer.classList.add('is-keyboard-navigation');
        const buttons = [...viewer.querySelectorAll('button')].filter(b=>!b.hidden && !b.disabled);
        const first = buttons[0], last = buttons[buttons.length-1];
        if(e.shiftKey && (document.activeElement===first || document.activeElement===viewer)){e.preventDefault();last.focus();}
        else if(!e.shiftKey && (document.activeElement===last || document.activeElement===viewer)){e.preventDefault();first.focus();}
      }
      else if(e.key==='Escape'){e.preventDefault();closeViewer();}
      else if(e.key==='+' || e.key==='='){e.preventDefault();zoomTo(scale*1.5);}
      else if(e.key==='-' || e.key==='−'){e.preventDefault();zoomTo(scale/1.5);}
      else if(e.key==='0'){e.preventDefault();hideHint();resetZoom();}
      else if(e.key==='ArrowLeft'){e.preventDefault();showFrame(active-1,-1);}
      else if(e.key==='ArrowRight'){e.preventDefault();showFrame(active+1,1);}
    });
    document.addEventListener('fullscreenchange',()=>{
      if (ownedFullscreen && document.fullscreenElement !== viewer) closeViewer();
    });
  }
  function initComparison(project) {
    const defaultLabels = ['Лог', 'Rec.709', 'Первичная коррекция', 'Цвет и кожа', 'Грейд', 'Финал'];
    const labels = Array.isArray(TEXTS.comparisonLabels) && TEXTS.comparisonLabels.length
      ? TEXTS.comparisonLabels
      : defaultLabels;
    // null или false полностью убирают блок сравнения.
    if (project.comparison == null || project.comparison === false) return;
    const configured = project.comparison.frames;
    if (configured === null) return;
    const steps = Array.isArray(configured) && configured.length ? configured : labels.map(label => ({label, src:''}));
    const section = document.createElement('section');
    section.className = 'project-section project-comparison';
    section.setAttribute('aria-labelledby', 'comparisonTitle');
    const arrow = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="m15 4-8 8 8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    section.innerHTML = `<h2 class="visually-hidden" id="comparisonTitle">${esc(text('comparisonHeading', 'Сравнение этапов обработки'))}</h2><div class="comparison-player" tabindex="0" role="group" aria-label="Сравнение этапов: используйте стрелки влево и вправо"><div class="comparison-stage"><div class="comparison-window"><div class="comparison-picture"></div><p class="comparison-status" role="status"></p></div><button class="comparison-arrow comparison-prev" type="button" aria-label="Предыдущий этап">${arrow}</button><button class="comparison-arrow comparison-next" type="button" aria-label="Следующий этап">${arrow}</button></div><nav class="comparison-path" aria-label="Этапы обработки">${steps.map((step, i) => `${i ? '<span class="comparison-separator" aria-hidden="true"><svg viewBox="0 0 24 16" width="20" height="16" focusable="false"><path d="M2 8h19m-6-5 6 5-6 5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : ''}<button type="button" data-step="${i}" aria-pressed="${i === 0}">${esc(step.label || labels[i] || 'Этап ' + (i+1))}</button>`).join('')}</nav><span class="visually-hidden comparison-announcement" role="status" aria-live="polite"></span></div>`;
    qs('#projectContent').append(section);
    const player = section.querySelector('.comparison-player');
    const picture = section.querySelector('.comparison-picture');
    const status = section.querySelector('.comparison-status');
    const buttons = [...section.querySelectorAll('[data-step]')];
    const previous = section.querySelector('.comparison-prev');
    const next = section.querySelector('.comparison-next');
    previous.hidden = next.hidden = steps.length < 2;
    let active = 0, request = 0;
    const cache = new Map();
    function load(src) {
      if (!cache.has(src)) {
        const im = new Image();
        im.className = 'comparison-image';
        im.draggable = false;
        im.src = src;
        const promise = im.decode().then(() => im).catch(error => {cache.delete(src); throw error;});
        cache.set(src, promise);
      }
      return cache.get(src);
    }
    async function show(index) {
      active = (index + steps.length) % steps.length;
      const token = ++request, step = steps[active];
      const label = step.label || labels[active] || 'Этап ' + (active+1);
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
      section.querySelector('.comparison-announcement').textContent = `Этап ${active+1} из ${steps.length}: ${label}`;
      const src = String(step.original || step.src || '').trim();
      if (!src || safeUrl(src) === '#') {
        picture.replaceChildren();
        status.textContent = `Кадр «${label}» пока не добавлен`;
        status.hidden = false; player.removeAttribute('aria-busy');
        return;
      }
      // Смена только целого декодированного оригинала: никаких переходов и фильтров.
      picture.replaceChildren();
      player.setAttribute('aria-busy', 'true'); status.textContent = 'Загрузка кадра…'; status.hidden = false;
      try {
        const im = await load(src);
        if (request !== token) return;
        im.alt = project.title + ' — ' + label;
        picture.replaceChildren(im);
        status.hidden = true; player.removeAttribute('aria-busy');
        // Подготовка соседних этапов для мгновенного следующего переключения.
        [active-1, active+1].forEach(i => {
          const neighbor = steps[(i+steps.length)%steps.length];
          const url = String(neighbor.original || neighbor.src || '').trim();
          if (url && safeUrl(url) !== '#') load(url).catch(() => {});
        });
      } catch (_) {
        if (request !== token) return;
        status.textContent = `Не удалось загрузить кадр «${label}»`;
        player.removeAttribute('aria-busy');
      }
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
    previous.addEventListener('click', () => show(active-1));
    next.addEventListener('click', () => show(active+1));
    player.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft') {e.preventDefault(); show(active-1);}
      else if (e.key === 'ArrowRight') {e.preventDefault(); show(active+1);}
      else if (e.key === 'Home') {e.preventDefault(); show(0);}
      else if (e.key === 'End') {e.preventDefault(); show(steps.length-1);}
    });
    show(0);
  }
  // Тексты из data.js подставляются во все размеченные элементы страницы.
  document.querySelectorAll('[data-text]').forEach(el => {
    const key = el.getAttribute('data-text');
    if (TEXTS[key] != null) el.textContent = fillSite(TEXTS[key]);
  });
  document.querySelectorAll('[data-text-content]').forEach(el => {
    const key = el.getAttribute('data-text-content');
    if (TEXTS[key] != null) el.setAttribute('content', fillSite(TEXTS[key]));
  });
  document.querySelectorAll('[data-brand]').forEach(e => e.textContent = SITE.name);
  const footName = qs('#footName'); if (footName) footName.textContent = SITE.name;
  const year = qs('#year'); if (year) year.textContent = new Date().getFullYear();

  // Кнопка «наверх»: появляется после прокрутки, возвращает плавно к началу.
  const toTop = qs('.to-top');
  if (toTop) {
    const toggleToTop = () => toTop.classList.toggle('is-visible', window.scrollY > 120);
    toggleToTop();
    window.addEventListener('scroll', toggleToTop, {passive: true});
    toTop.addEventListener('click', () => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'});
    });
  }

  const page = document.body.dataset.page;
  if (page === 'contacts') {
    // Контакты живут на отдельной странице; данные берутся из data.js.
    const list = qs('#contactList');
    const status = qs('#contactStatus');
    let statusTimer = 0;
    // Копирование почты: современный API, а при его отсутствии или отказе — скрытое поле.
    function legacyCopy(value) {
      return new Promise((resolve, reject) => {
        const area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.append(area);
        area.focus();
        area.select();
        area.setSelectionRange(0, area.value.length);
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (_) {}
        area.remove();
        ok ? resolve() : reject(new Error('copy'));
      });
    }
    function copyText(value) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(value).catch(() => legacyCopy(value));
      }
      return legacyCopy(value);
    }
    if (list) {
      // Каждый контакт — иконка соцсети и подпись под ней.
      // Почта — кнопка: по нажатию адрес копируется, ссылка не открывается.
      list.innerHTML = (SITE.socials || []).map(s => {
        const email = s.type === 'email';
        const icon = SOCIAL_ICONS[s.type] || SOCIAL_ICONS.website;
        const label = s.label || s.type || 'Контакт';
        const detail = s.handle || s.url || '';
        if (email) {
          const address = String(s.handle || s.url || '').replace(/^mailto:/i, '');
          return `<button class="contact-card contact-copy" type="button" data-copy="${esc(address)}" aria-label="Скопировать почту — ${esc(address)}"><span class="contact-icon" aria-hidden="true">${icon}</span><span class="contact-label">${esc(label)}</span></button>`;
        }
        const aria = detail ? `${label} — ${detail}` : label;
        return `<a class="contact-card" href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(aria)}"><span class="contact-icon" aria-hidden="true">${icon}</span><span class="contact-label">${esc(label)}</span></a>`;
      }).join('');
      list.addEventListener('click', e => {
        const button = e.target.closest('.contact-copy');
        if (!button) return;
        const address = button.dataset.copy;
        const label = button.querySelector('.contact-label');
        if (label && !button.dataset.label) button.dataset.label = label.textContent;
        const finish = ok => {
          if (label) label.textContent = ok ? text('contactCopied', 'Скопировано') : text('contactCopyError', 'Не удалось');
          button.classList.toggle('is-copied', ok);
          if (status) status.textContent = ok ? `Почта ${address} скопирована` : 'Не удалось скопировать почту';
          clearTimeout(statusTimer);
          statusTimer = setTimeout(() => {
            if (label) label.textContent = button.dataset.label;
            button.classList.remove('is-copied');
            if (status) status.textContent = '';
          }, 2000);
        };
        copyText(address).then(() => finish(true), () => finish(false));
      });
    }
  } else if (page === 'home') {
    function renderGrid() {
      const projects = SITE.projects;
      // На телефоне плитка в одну колонку: без загрузки хватает первых двух.
      const eagerLimit = matchMedia('(max-width:700px)').matches ? 2 : 5;
      qs('#grid').innerHTML = projects.map((p,i) => `<a class="frame-link" href="${link(p)}" aria-label="${esc(p.title + (p.subtitle ? ' — ' + p.subtitle : ''))}"><img src="${esc(safeUrl(p.preview))}" alt="${esc(p.title)}: превью" ${i===0 ? 'fetchpriority="high" ' : ''}${i >= eagerLimit ? 'loading="lazy"' : ''}><span class="scrim" aria-hidden="true"></span><span class="frame-copy"><strong>${esc(p.title)}</strong>${p.subtitle ? '<small>'+esc(p.subtitle)+'</small>' : ''}</span></a>`).join('');
      qs('#emptyState').hidden = projects.length !== 0;
    }
    // На телефоне затемнение и название появляются только пока палец лежит
    // на кадре. Класс снимается при отпускании, отмене касания, уходе со
    // страницы и потере фокуса — залипнуть затемнение не может.
    function initTouchTiles() {
      const grid = qs('#grid');
      if (!grid) return;
      const clear = () => grid.querySelectorAll('.frame-link.is-touching').forEach(tile => tile.classList.remove('is-touching'));
      grid.addEventListener('touchstart', e => {
        const tile = e.target.closest('.frame-link');
        if (!tile) return;
        clear();
        tile.classList.add('is-touching');
      }, { passive: true });
      document.addEventListener('touchend', clear, { passive: true });
      document.addEventListener('touchcancel', clear, { passive: true });
      window.addEventListener('blur', clear);
      window.addEventListener('pageshow', clear);
      document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
      document.addEventListener('pointerdown', e => {
        if (!e.target.closest('.frame-link')) clear();
      }, { passive: true });
    }
    renderGrid();
    initTouchTiles();
    scheduleWarm(null);
  } else {
    const id = new URLSearchParams(location.search).get('id');
    const p = SITE.projects.find(p=>p.id===id);
    const root = qs('#projectContent');
    if (!p) {
      document.title = text('projectNotFoundTitle', 'Проект не найден') + ' — ' + SITE.name;
      root.innerHTML = '<header class="project-header"><h1>'+esc(text('projectNotFoundTitle', 'Проект не найден'))+'</h1><p class="project-subtitle">'+esc(text('projectNotFoundText', 'Возможно, ссылка устарела — вернитесь к списку работ.'))+'</p></header>';
      return;
    }
    document.title = p.title + ' — ' + SITE.name;
    qs('meta[name="description"]').content = p.description;
    // frames: null полностью убирает галерею; пустой массив — прежний запасной
    // вариант с превью проекта. description: null и video: null тоже скрывают блоки.
    const frames = p.frames === null
      ? []
      : (Array.isArray(p.frames) && p.frames.length ? p.frames : (p.preview ? [p.preview] : []));
    // 4K первого кадра начинает грузиться сразу, ещё до клика: полный экран
    // открывается с полным разрешением почти мгновенно.
    const firstFull = frames[0] && typeof frames[0] === 'object' ? originalSrc(frames[0]) : null;
    if (firstFull) {
      const pre = document.createElement('link');
      pre.rel = 'preload'; pre.as = 'image'; pre.href = firstFull;
      document.head.appendChild(pre);
    }
    function renderStill(f, i, extraClass = '') {
      const src = safeUrl(frameSrc(f)), thumb = frameThumb(f);
      const alt = esc(typeof f === 'object' && f.alt ? f.alt : p.title + ' — кадр ' + (i+1));
      // Браузер сам выбирает копию под ширину ячейки: крупный кадр, два малых справа или общая сетка.
      const sizes = i === 0
        ? '(max-width: 700px) 100vw, 66vw'
        : i < 3
          ? '(max-width: 700px) 50vw, 33vw'
          : '(max-width: 560px) 100vw, (max-width: 860px) 50vw, (max-width: 1000px) 33vw, 25vw';
      const srcset = thumb ? `${esc(safeUrl(thumb))} 1280w, ${esc(src)} 1920w` : '';
      return `<figure class="still${extraClass ? ' ' + extraClass : ''}"><button class="still-open" type="button" data-frame-index="${i}" aria-label="Открыть кадр ${i+1} в полном размере"><img src="${esc(thumb || src)}"${srcset ? ` srcset="${srcset}" sizes="${sizes}"` : ''} alt="${alt}"${i === 0 ? ' fetchpriority="high"' : ''}${i > 3 ? ' loading="lazy"' : ''}></button>${typeof f === 'object' && f.caption ? `<figcaption>${esc(f.caption)}</figcaption>` : ''}</figure>`;
    }
    function renderFeature() {
      const lead = frames.slice(0, 3), rest = frames.slice(3);
      // Формат верхнего блока с первым кадром: firstFrameRatio из projects.js.
      const featureRatio = parseRatio(firstFrameRatioOf(p));
      const mosaicStyle = featureRatio ? ` style="--feature-ratio:${featureRatio.toFixed(6)}"` : '';
      const mosaic = `<div class="feature-mosaic feature-count-${Math.min(lead.length, 3)}"${mosaicStyle}>${lead.map((f, i) => renderStill(f, i, i === 0 ? 'feature-main' : 'feature-side')).join('')}</div>`;
      const grid = rest.length ? `<div class="feature-stills">${rest.map((f, i) => renderStill(f, i + 3)).join('')}</div>` : '';
      return mosaic + grid;
    }
    // firstFrameRatio: 'original' — после загрузки первого кадра подставляем
    // его настоящие пропорции, чтобы картинка не обрезалась.
    function applyFeatureRatio() {
      if (!isOriginalRatio(firstFrameRatioOf(p))) return;
      const mosaic = root.querySelector('.feature-mosaic');
      const image = mosaic && mosaic.querySelector('.feature-main img');
      if (!mosaic || !image) return;
      const setRatio = () => {
        if (!image.naturalWidth || !image.naturalHeight) return;
        mosaic.style.setProperty('--feature-ratio', (image.naturalWidth / image.naturalHeight).toFixed(6));
      };
      if (image.complete && image.naturalWidth) setRatio();
      else image.addEventListener('load', setRatio, { once: true });
    }
    const videoSection = p.video
      ? `<section class="project-section project-video" aria-label="${esc(text('videoHeading', 'Видео проекта'))}"><div id="videoContent"></div></section>`
      : '';
    const description = String(p.description || '').trim()
      ? `<section class="project-description" aria-label="Описание проекта"><p>${linkify(p.description)}</p></section>`
      : '';
    const gallery = frames.length
      ? `<section class="project-section project-frames" aria-label="Галерея кадров">${renderFeature()}</section>`
      : '';
    root.innerHTML = `<header class="project-header"><h1>${esc(p.title)}</h1>${p.subtitle ? '<p class="project-subtitle">'+esc(p.subtitle)+'</p>' : ''}</header>${description}${videoSection}${gallery}`;
    if (frames.length) {
      initLightbox(frames, p.title);
      applyFeatureRatio();
    }
    initComparison(p);
    scheduleWarm(p.id);
    if (p.video) {
      const v = p.video, holder = qs('#videoContent');
      const start = Math.max(0, Number(v.start)||0), end = Number(v.end)>start ? Number(v.end) : null;
      const provider = v.provider;
      const isFile = provider === 'file';
      const isEmbed = provider === 'youtube' || provider === 'vimeo' || provider === 'kinescope';
      holder.className = 'video-wrap' + (isFile ? ' is-file' : isEmbed ? ' is-embed' : '');

      // Пропорции плеера всегда совпадают с пропорциями ролика:
      // если видео не 16:9, полей вокруг кадра нет.
      const applyRatio = value => {
        const ratio = parseRatio(value);
        if (!ratio) return;
        holder.style.setProperty('--video-ratio', ratio.toFixed(6));
        holder.classList.toggle('is-portrait', ratio < 1);
      };
      applyRatio(v.ratio); // необязательная подсказка из projects.js; ниже уточняется автоматически

      // Запросы для автоопределения пропорций не должны «висеть»: если сервис не ответил за 5 с, остаётся пропорция по умолчанию или подсказка ratio.
      const fetchWithTimeout = (url, ms = 5000) => {
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
        return fetch(url, { credentials: 'omit', signal: ctrl ? ctrl.signal : undefined })
          .finally(() => { if (timer) clearTimeout(timer); });
      };
      const fetchJson = url => fetchWithTimeout(url).then(r => r.ok ? r.json() : null).catch(() => null);
      const detectRatio = async embedId => {
        // Kinescope: точные размеры кадра есть в HTML встроенного плеера.
        if (provider === 'kinescope') {
          const html = await fetchWithTimeout('https://kinescope.io/embed/' + encodeURIComponent(embedId))
            .then(r => r.ok ? r.text() : '').catch(() => '');
          const size = name => {
            const m = html.match(new RegExp('property=["\']og:video:' + name + '["\'][^>]*content=["\'](\\d+)', 'i'))
              || html.match(new RegExp('content=["\'](\\d+)["\'][^>]*property=["\']og:video:' + name + '["\']', 'i'));
            return m ? Number(m[1]) : 0;
          };
          const w = size('width'), h = size('height');
          if (w > 0 && h > 0) return w / h;
        }
        // YouTube и Vimeo (и запасной вариант для Kinescope): данные oEmbed.
        const url = provider === 'youtube'
          ? 'https://www.youtube.com/oembed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + embedId) + '&format=json'
          : provider === 'vimeo'
            ? 'https://vimeo.com/api/oembed.json?url=' + encodeURIComponent('https://vimeo.com/' + embedId)
            : 'https://kinescope.io/oembed?url=' + encodeURIComponent('https://kinescope.io/' + embedId) + '&format=json';
        const data = await fetchJson(url);
        const w = Number(data && data.width), h = Number(data && data.height);
        return w > 0 && h > 0 ? w / h : 0;
      };

      if (isFile) {
        const player = document.createElement('video'); player.controls=true;player.playsInline=true;player.preload='metadata';player.src=safeUrl(v.src);player.poster=safeUrl(v.poster || p.preview);
        player.setAttribute('aria-label', 'Видеофрагмент — '+p.title); holder.append(player);
        player.addEventListener('loadedmetadata',()=>{
          if (player.videoWidth && player.videoHeight) applyRatio(player.videoWidth / player.videoHeight);
          if(start < player.duration) player.currentTime=start;
        });
        player.addEventListener('play',()=>{if(player.currentTime<start || (end && player.currentTime>=end)) player.currentTime=start;});
        player.addEventListener('timeupdate',()=>{if(end && player.currentTime>=end){player.pause();player.currentTime=start;}});
        player.addEventListener('seeking',()=>{if(player.currentTime<start || (end && player.currentTime>end)) player.currentTime=start;});
        player.addEventListener('error',()=>{holder.className='video-empty'; holder.innerHTML='<p>'+esc(text('videoLoadError', 'Не удалось загрузить видео. Проверьте файл и путь к нему в projects.js.'))+'</p>';});
      } else if (isEmbed) {
        const player = document.createElement('iframe'); player.title='Видео — '+p.title;player.loading='lazy';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';
        let embedId = v.id, makeSrc;
        if (provider === 'kinescope') {
          // Kinescope: id или полная ссылка на видео (https://kinescope.io/embed/ID).
          // seek+duration показывают только фрагмент, t — старт с доступным началом.
          const raw = String(v.id || v.src || '').trim();
          embedId = (raw.match(/kinescope\.io\/(?:embed\/)?([\w-]+)/i) || [])[1] || (/^[\w-]+$/.test(raw) ? raw : '');
          if (!embedId) { holder.className='video-empty'; holder.textContent='Не удалось определить ID видео Kinescope. Укажите его в поле id в projects.js.'; return; }
          makeSrc = auto => {
            const params = [];
            if (start && end > start) params.push('seek='+Math.floor(start), 'duration='+Math.ceil(end-start));
            else if (start) params.push('t='+Math.floor(start));
            if (auto) params.push('autoplay=true', 'preload=true');
            else if (!v.preload) params.push('preload=false'); // по умолчанию грузится только постер
            return 'https://kinescope.io/embed/' + encodeURIComponent(embedId) + (params.length ? '?' + params.join('&') : '');
          };
          player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;';
        } else if (provider === 'youtube') {
          player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
          makeSrc = auto => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?start=${Math.floor(start)}${end?'&end='+Math.floor(end):''}&rel=0${auto?'&autoplay=1':''}`;
        } else {
          player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
          makeSrc = auto => `https://player.vimeo.com/video/${encodeURIComponent(v.id)}${auto?'?autoplay=1':''}#t=${Math.floor(start)}s`;
        }
        player.src = makeSrc(false);
        holder.append(player);
        if (embedId) detectRatio(embedId).then(ratio => { if (ratio > 0) applyRatio(ratio); });
        // Своя обложка (поле poster в projects.js): показывается до нажатия,
        // после нажатия плеер запускается с автовоспроизведением.
        if (v.poster) {
          const cover = document.createElement('button');
          cover.type = 'button';
          cover.className = 'video-cover';
          cover.setAttribute('aria-label', 'Смотреть видео — ' + p.title);
          cover.innerHTML = `<img src="${esc(safeUrl(v.poster))}" alt=""><span class="video-cover-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" focusable="false"><path fill="currentColor" d="M8 5.2v13.6L19.4 12 8 5.2Z"/></svg></span>`;
          cover.addEventListener('click', () => {
            cover.remove();
            player.src = makeSrc(true);
          }, { once: true });
          holder.append(cover);
        }
      } else {holder.className='video-empty';holder.textContent='Неизвестный формат видео. Используйте file, youtube, vimeo или kinescope.';}
    }
  }
})();
