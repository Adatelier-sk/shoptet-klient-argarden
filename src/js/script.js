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
  const menu = home?.querySelector('#navigation .menu-level-1');
  if (!menu || menu.querySelector('.ag-jump')) return;
  const first = menu.firstElementChild;
  for (const [label, href] of [['Domov', '/'], ['O nás', '#ag-about'], ['Realizácie', '#ag-projects']]) {
    if (href !== '/' && !home.querySelector(href)) continue;
    if (menu.querySelector('a[href="' + href + '"]')) continue;
    const li = document.createElement('li');
    li.className = 'ag-jump';
    li.setAttribute('role', 'none');
    const link = document.createElement('a');
    link.setAttribute('role', 'menuitem');
    link.href = href;
    link.textContent = label;
    if (href === '/') link.setAttribute('aria-current', 'page');
    li.append(link);
    menu.insertBefore(li, first);
  }
})();
