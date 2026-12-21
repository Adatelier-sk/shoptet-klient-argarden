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
