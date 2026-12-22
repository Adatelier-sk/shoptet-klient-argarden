(() => {
  const root = document.querySelector('.in-index .overall-wrapper');
  if (!root) return;
  const block = selector => root.querySelector(selector)?.closest('.overall-wrapper > .content-wrapper');
  const about = block('.welcome .ag-about');
  const tools = block('.mainkat-tools-section');
  const services = block('.adtl-sluzby');
  if (!about || !tools || !services || new Set([about, tools, services]).size !== 3) return;
  if (services.querySelector('.products, .benefitBanner') || tools.querySelector('.products')) return;
  if (tools.previousElementSibling !== services) services.after(tools);
  if (services.previousElementSibling !== about) services.before(about);
})();

(() => {
  const body = document.body;
  const header = document.querySelector('#header');
  const nativeHeader = header?.querySelector('.navigation-wrapper');
  if (!nativeHeader || header.querySelector('#ag-site-header')) return;
  const commercial = !body.matches('.in-index,.type-page') || body.classList.contains('ordering-process');
  const nativeTop = nativeHeader.querySelector('.header-top');
  const nativeSearch = nativeTop?.querySelector('.search form');
  const searchPanel = nativeSearch?.closest('.search');
  const nativeAccount = nativeHeader.querySelector('.navigationActions a[href]');
  const nativeButtons = nativeTop?.querySelector('.navigation-buttons');
  const links = [
    ['Domov', '/'],
    ['E-shop', '/eshop/'],
    ['O nás', '/o-nas/'],
    ['Služby', '/nase-sluzby/'],
    ['Realizácie', '/realizacie/'],
    ['Požičovňa', '/pozicovna-naradia/'],
    ['Kontakt', '/kontakty/']
  ];
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const servicePaths = ['/realizacia-zahrad','/terenne-upravy','/travniky','/zavlahove-systemy','/jazierka-a-vodne-prvky','/zelene-strechy','/3d-navrhy-a-vizualizacie','/udrzba-zahrad'];
  function navLinks() {
    return links.map(([label, href]) => {
      const active = pathname === (href.replace(/\/+$/, '') || '/') || href === '/nase-sluzby/' && servicePaths.includes(pathname) || href === '/pozicovna-naradia/' && body.classList.contains('in-pozicovna-naradia');
      return '<a href="' + href + '"' + (active ? ' aria-current="page"' : '') + '>' + label + '</a>';
    }).join('');
  }
  const wrapper = document.createElement('div');
  wrapper.id = 'ag-site-header';
  const searchButton = searchPanel ? '<button type="button" class="ag-header-search" aria-expanded="false" aria-controls="ag-header-search-panel" aria-label="Otvoriť vyhľadávanie"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></svg></button>' : '';
  wrapper.innerHTML = '<div class="ag-header-row"><a href="/" class="ag-header-brand">AR GARDEN</a><nav class="ag-header-nav" aria-label="Hlavná navigácia">' + navLinks() + '</nav><div class="ag-header-actions">' + searchButton + '<button type="button" class="ag-header-toggle" aria-expanded="false" aria-controls="ag-mobile-navigation" aria-label="Otvoriť menu"><svg class="ag-header-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path class="ag-header-menu" d="M4 6h16M4 12h16M4 18h16"/><path class="ag-header-close" d="m6 6 12 12M18 6 6 18"/></svg></button></div></div><nav id="ag-mobile-navigation" class="ag-header-mobile" aria-label="Mobilná navigácia" hidden>' + navLinks() + '</nav>';
  const toggle = wrapper.querySelector('.ag-header-toggle');
  const mobile = wrapper.querySelector('#ag-mobile-navigation');
  const searchToggle = wrapper.querySelector('.ag-header-search');
  if (searchPanel) searchPanel.id = 'ag-header-search-panel';
  function setSearch(open, restoreFocus = false) {
    if (!searchToggle) return;
    if (open) setOpen(false);
    body.classList.toggle('ag-header-search-open', open);
    searchToggle.setAttribute('aria-expanded', String(open));
    searchToggle.setAttribute('aria-label', open ? 'Zavrieť vyhľadávanie' : 'Otvoriť vyhľadávanie');
    if (open) nativeSearch.querySelector('input[type="search"],input[name="string"]')?.focus({preventScroll:true});
    else if (restoreFocus) searchToggle.focus();
  }
  function setOpen(open, restoreFocus = false) {
    if (open) setSearch(false);
    mobile.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zavrieť menu' : 'Otvoriť menu');
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(mobile.hidden));
  searchToggle?.addEventListener('click', () => setSearch(!body.classList.contains('ag-header-search-open')));
  mobile.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!mobile.hidden) setOpen(false, true);
    else if (body.classList.contains('ag-header-search-open')) setSearch(false, true);
  });
  document.addEventListener('pointerdown', event => {
    if (!mobile.hidden && !wrapper.contains(event.target)) setOpen(false);
    if (body.classList.contains('ag-header-search-open') && !header.contains(event.target)) setSearch(false);
  });
  matchMedia('(min-width:1200px)').addEventListener('change', event => { if (event.matches) setOpen(false); });
  header.prepend(wrapper);
  if (commercial && nativeButtons) {
    if (nativeAccount) {
      const account = document.createElement('a');
      account.className = 'ag-header-account';
      account.href = nativeAccount.href;
      account.rel = 'nofollow';
      account.textContent = nativeAccount.textContent.trim() || 'Môj účet';
      nativeButtons.prepend(account);
    }
    toggle.before(nativeButtons);
    body.classList.add('ag-header-commerce');
  }
  body.classList.add('ag-header-ready');
})();

(() => {
  function setup() {
    const slider = document.querySelector('.in-index #carousel');
    const $ = window.jQuery;
    if (!slider || slider.classList.contains('ag-ready') || !$?.fn?.carousel) return;
    const items = [...slider.querySelectorAll('.carousel-inner > .item')];
    if (items.length < 2 || !items.every(item => item.querySelector('.ag-hero'))) return;
    const native = $(slider);
    slider.removeAttribute('data-ride');
    native.carousel('pause');
    slider.classList.remove('slide');
    function warm(index) {
      const image = items[index].querySelector('.ag-hero img');
      if (!image || image.loading !== 'lazy') return;
      image.fetchPriority = 'low';
      image.loading = 'eager';
    }
    const controls = document.createElement('div');
    controls.className = 'ag-controls';
    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer;
    function button(label, icon, action, className = '') {
      const element = document.createElement('button');
      element.type = 'button';
      element.className = className;
      element.setAttribute('aria-label', label);
      element.textContent = icon;
      element.addEventListener('click', action);
      controls.append(element);
      return element;
    }
    function schedule() {
      clearTimeout(timer);
      if (!paused && !document.hidden) {
        timer = setTimeout(() => native.carousel('next'), 6500);
      }
    }
    function update() {
      play.setAttribute('aria-label', paused ? 'Spustiť automatické prepínanie' : 'Pozastaviť automatické prepínanie');
      play.classList.toggle('ag-paused', paused);
      items.forEach((item, index) => {
        bars[index].setAttribute('aria-pressed', String(item.classList.contains('active')));
      });
      const current = items.findIndex(item => item.classList.contains('active'));
      if (current >= 0) warm((current + 1) % items.length);
      schedule();
    }
    function move(target) {
      paused = true;
      update();
      if (typeof target === 'number' && items[target].classList.contains('active')) return;
      native.carousel(target);
    }
    const bars = items.map((item, index) => button('Zobraziť snímku ' + (index + 1) + ': ' + (item.querySelector('h2')?.textContent || ''), '', () => move(index), 'ag-bar'));
    const play = button('', '', () => { paused = !paused; update(); }, 'ag-play');
    button('Predchádzajúca snímka', '←', () => move('prev'));
    button('Nasledujúca snímka', '→', () => move('next'));
    slider.append(controls);
    slider.classList.add('ag-ready');
    native.on('slid.bs.carousel', update);
    slider.addEventListener('mouseenter', () => clearTimeout(timer));
    slider.addEventListener('mouseleave', schedule);
    slider.addEventListener('focusin', event => {
      if (!controls.contains(event.target)) { paused = true; update(); }
    });
    document.addEventListener('visibilitychange', schedule);
    update();
  }
  if (window.jQuery?.fn?.carousel) setup();
  else window.addEventListener('load', setup, { once: true });
})();

(() => {
  const page = document.querySelector('#ag-service-detail');
  const message = page?.querySelector('#formContact textarea[name="message"]');
  const title = page?.querySelector('.ag-service-hero h2')?.textContent.trim();
  if (!message || !title || page.dataset.agInquiryReady) return;
  page.dataset.agInquiryReady = 'true';
  if (!message.value.trim()) {
    message.value = 'Mám záujem o službu: ' + title + '.\n\n';
    message.dispatchEvent(new Event('input', { bubbles: true }));
  }
})();

(() => {
  const footer = document.querySelector('#footer');
  if (!footer || footer.classList.contains('ag-footer-ready')) return;
  const blocks = ['.ag-footer-brand', '.ag-footer-nav', '.ag-footer-shop', '.ag-footer-contact'];
  if (!blocks.every(selector => footer.querySelector(selector))) return;
  const bottom = footer.querySelector('.footer-bottom');
  const legal = footer.querySelector('.ag-footer-legal');
  const copyright = bottom?.querySelector('.copyright');
  if (!bottom || !legal || !copyright) return;
  const cookies = copyright.querySelector('.js-cookies-settings');
  if (cookies) {
    const item = document.createElement('li');
    item.append(cookies);
    legal.append(item);
  }
  for (const node of copyright.childNodes) {
    if (node.nodeType === Node.TEXT_NODE && /Copyright\s+\d{4}/i.test(node.textContent)) {
      node.textContent = node.textContent.replace(/Copyright\s+/i, '© ');
      break;
    }
  }
  bottom.append(legal);
  footer.classList.add('ag-footer-ready');
})();

(() => {
  const detail = document.querySelector('.type-product .p-detail');
  const top = detail?.querySelector('.product-top');
  const info = top?.querySelector('.p-info-wrapper');
  const gallery = top?.querySelector('.p-image-wrapper');
  const title = detail?.querySelector('.p-detail-inner-header');
  if (!info || !gallery || !title || detail.classList.contains('ag-detail-ready')) return;
  const rental = document.body.classList.contains('in-pozicovna-naradia') || !!detail.querySelector('.flag-prenajom');
  const short = info.querySelector('.p-short-description');
  const flags = top.querySelector('.p-detail-info');
  const flagsRow = flags?.parentElement;
  info.prepend(title);
  if (short) title.after(short);
  if (flags && flagsRow?.parentElement === top && flagsRow.children.length === 1) {
    info.prepend(flags);
    flagsRow.classList.add('ag-detail-empty');
  }
  if (rental) {
    const back = document.createElement('a');
    back.className = 'ag-detail-back';
    back.href = '/pozicovna-naradia/';
    back.textContent = '← Späť do požičovne';
    detail.querySelector('.p-detail-inner')?.prepend(back);
  }
  detail.classList.add('ag-detail-ready');
  if (!rental) return;
  const question = info.querySelector('a[data-testid="buttonAskQuestion"]');
  const tabs = detail.querySelector('.p-detail-tabs-wrapper');
  if (!question || !tabs || tabs.parentElement !== detail) return;
  const section = document.createElement('section');
  section.className = 'ag-rental-inquiry';
  section.id = 'ag-rental-inquiry';
  section.setAttribute('aria-labelledby', 'ag-rental-inquiry-title');
  section.innerHTML = '<h2 id="ag-rental-inquiry-title">Mám záujem o prenájom</h2><p>Nezáväzný dopyt. Dostupnosť stroja a konečnú cenu vám potvrdí AR GARDEN.</p><form class="ag-rental-date-form"><div class="ag-rental-fields"><label>Dátum prevzatia<input type="date" name="fromDate" required></label><label>Čas prevzatia<input type="time" name="fromTime" value="08:00" required></label><label>Dátum vrátenia<input type="date" name="toDate" required></label><label>Čas vrátenia<input type="time" name="toTime" value="08:00" required></label></div><div class="ag-rental-estimate" role="status" aria-live="polite"></div><button type="submit" class="ag-rental-submit">Pokračovať na dopyt</button><p class="ag-rental-note">V ďalšom kroku doplníte e-mail, telefón a správu. Výpočet nezahŕňa prípadnú kauciu ani dopravu.</p></form>';
  tabs.after(section);
  detail.classList.add('ag-rental-detail');
  const form = section.querySelector('form');
  const fields = form.elements;
  const estimate = section.querySelector('.ag-rental-estimate');
  const localDate = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const next = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
  fields.fromDate.min = localDate(today);
  fields.fromDate.value = localDate(tomorrow);
  fields.toDate.min = fields.fromDate.value;
  fields.toDate.value = localDate(next);
  const currency = new Intl.NumberFormat('sk-SK', {style:'currency',currency:'EUR'});
  function dailyPrice() {
    const holders = [...info.querySelectorAll('.price-final-holder')].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
    if (holders.length !== 1) return null;
    const match = holders[0].textContent.replace(/\s+/g,' ').trim().match(/^([\d., ]+)\s*€\s*\/\s*deň$/i);
    if (!match) return null;
    const value = Number(match[1].replace(/\s/g,'').replace(',','.'));
    return Number.isFinite(value) && value >= 0 ? value : null;
  }
  function calculate() {
    fields.toDate.min = fields.fromDate.value || localDate(today);
    const start = new Date(fields.fromDate.value + 'T' + fields.fromTime.value);
    const end = new Date(fields.toDate.value + 'T' + fields.toTime.value);
    const ms = end - start;
    const valid = Number.isFinite(ms) && ms > 0 && start.getTime() >= Date.now();
    fields.toTime.setCustomValidity(valid ? '' : 'Prevzatie nesmie byť v minulosti a vrátenie musí byť neskôr ako prevzatie.');
    if (!valid) {estimate.textContent = 'Vyberte platný termín prenájmu.'; return null;}
    const amount = info.querySelector('input[name="amount"]');
    const minDays = Math.max(1, Math.ceil(Number(amount?.min) || 1));
    const days = Math.max(minDays, Math.ceil(ms / 86400000));
    const rate = dailyPrice();
    const total = rate === null ? null : days * rate;
    estimate.textContent = 'Účtované dni: ' + days + ' · Orientačná cena: ' + (total === null ? 'na vyžiadanie' : currency.format(total));
    return {days, total};
  }
  form.addEventListener('input', calculate);
  form.addEventListener('change', calculate);
  const price = info.querySelector('.p-final-price-wrapper');
  if (price) new MutationObserver(calculate).observe(price,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style']});
  let pendingTimer;
  let pendingObserver;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = calculate();
    if (!result || !form.reportValidity()) return;
    const message = 'Dobrý deň, mám záujem o prenájom stroja: ' + (title.querySelector('h1')?.textContent.trim() || '') + '\nPrevzatie: ' + fields.fromDate.value + ' o ' + fields.fromTime.value + '\nVrátenie: ' + fields.toDate.value + ' o ' + fields.toTime.value + '\nÚčtované dni: ' + result.days + (result.total === null ? '' : '\nOrientačná cena: ' + currency.format(result.total)) + '\nProsím o potvrdenie dostupnosti a konečnej ceny.';
    clearTimeout(pendingTimer);
    pendingObserver?.disconnect();
    const productId = detail.querySelector('meta[itemprop="productID"]')?.content;
    function fillQuestion() {
      const questionForm = document.querySelector('#formProductQuestion');
      const input = questionForm?.querySelector('#productQuestionMessage');
      if (!input || productId && questionForm.querySelector('input[name="productId"]')?.value !== productId) return;
      if (!input.value.trim()) {
        input.value = message;
        input.dispatchEvent(new Event('input',{bubbles:true}));
      }
      pendingObserver?.disconnect();
      clearTimeout(pendingTimer);
    }
    const modal = document.querySelector('#colorbox');
    pendingObserver = new MutationObserver(fillQuestion);
    pendingObserver.observe(modal || document.body,{childList:true,subtree:true});
    pendingTimer = setTimeout(() => pendingObserver?.disconnect(), 10000);
    question.click();
  });
  const button = document.createElement('a');
  button.className = 'ag-detail-inquiry-link';
  button.href = '#ag-rental-inquiry';
  button.textContent = 'Mám záujem o prenájom';
  (info.querySelector('.add-to-cart') || info.querySelector('.p-final-price-wrapper'))?.after(button);
  calculate();
})();

(() => {
  if (!document.body.matches('.type-category')) return;
  const rental = document.body.classList.contains('in-pozicovna-naradia');
  function updateCatalog() {
    if (!rental) {
      const categories = document.querySelector('#content .sidebar .box-categories');
      if (categories && !categories.closest('.ag-catalog-categories')) {
        const details = document.createElement('details');
        details.className = 'ag-catalog-categories';
        const summary = document.createElement('summary');
        summary.textContent = 'Kategórie';
        categories.before(details);
        details.append(summary, categories);
      }
    }
    document.querySelectorAll('#products .p').forEach(card => {
      const info = card.querySelector('.p-in-in');
      const name = info?.querySelector('a.name[href]');
      const tools = card.querySelector('.p-tools');
      const price = card.querySelector('.price-final');
      const flag = rental && card.querySelector('.flag-prenajom');
      if (!name || !tools) return;
      const status = info.querySelector('.ratings-wrapper');
      if (status) {
        status.classList.add('ag-catalog-card-status');
        if (info.firstElementChild !== status) info.prepend(status);
        if (flag && !status.contains(flag)) {
          flag.textContent = 'Prenájom';
          status.prepend(flag);
        }
      }
      const description = card.querySelector('.p-desc');
      if (description && !info.contains(description)) info.append(description);
      if (!rental) return;
      if (flag && price && !price.querySelector('.pr-list-unit,.ag-rental-unit') && !/\/\s*deň/i.test(price.textContent) && /€/.test(price.textContent)) {
        const unit = document.createElement('span');
        unit.className = 'ag-rental-unit';
        unit.textContent = ' / deň';
        price.append(unit);
      }
      if (!tools.querySelector('.ag-rental-card-detail')) {
        const original = [...tools.querySelectorAll('a[href]')].find(a => a.href === name.href);
        const link = original || document.createElement('a');
        link.classList.add('ag-rental-card-detail');
        link.href = name.href;
        link.setAttribute('aria-label', 'Detail: ' + name.textContent.trim());
        link.textContent = 'Detail';
        if (!original) tools.append(link);
      }
      card.classList.add('ag-rental-card-ready');
    });
  }
  updateCatalog();
  ['ShoptetDOMPageContentLoaded','ShoptetDOMPageMoreProductsLoaded','ShoptetDOMContentChanged'].forEach(event => document.addEventListener(event, updateCatalog));
})();
