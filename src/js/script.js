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
  const home = document.querySelector('.in-index');
  const profile = document.querySelector('#ag-profile');
  const contact = document.querySelector('#ag-contact');
  if (!home && !profile && !contact) return;
  const menu = document.querySelector('#navigation .menu-level-1');
  if (!menu || menu.querySelector('.ag-jump')) return;
  const services = menu.querySelector(':scope > .menu-item-785');
  const shop = menu.querySelector(':scope > .menu-item-705');
  if (services) menu.prepend(services);
  if (shop) menu.append(shop);
  const first = menu.firstElementChild;
  const about = '/o-nas/';
  const projects = home ? '#ag-projects' : '/#ag-projects';
  for (const [label, href] of [['Domov', '/'], ['O nás', about], ['Realizácie', projects]]) {
    if (href.startsWith('#') && !home?.querySelector(href)) continue;
    if (label === 'O nás' && menu.querySelector('a[href="/o-nas/"],a[href="/o-nas"]')) continue;
    if (menu.querySelector('a[href="' + href + '"]')) continue;
    const li = document.createElement('li');
    li.className = 'ag-jump';
    li.setAttribute('role', 'none');
    const link = document.createElement('a');
    link.setAttribute('role', 'menuitem');
    link.href = href;
    link.textContent = label;
    if (href === (profile ? '/o-nas/' : contact ? '/kontakty/' : '/')) link.setAttribute('aria-current', 'page');
    li.append(link);
    menu.insertBefore(li, href === projects && services ? services.nextElementSibling : first);
  }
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
