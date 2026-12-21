# AR Garden – titulná strana

Pred zmenami si ulož pôvodný obsah. V HEAD a BODY vymeň iba hash v existujúcich odkazoch. Carousel 01 je už vložený. Každý ďalší blok skopíruj do zdrojového HTML samostatne.

## HEAD

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Adatelier-sk/shoptet-klient-argarden@2ddc08385bec6ad2eba9e3fcb73eb7a7e782be56/dist/style.min.css">
```

## BODY

```html
<script defer src="https://cdn.jsdelivr.net/gh/Adatelier-sk/shoptet-klient-argarden@2ddc08385bec6ad2eba9e3fcb73eb7a7e782be56/dist/script.min.js"></script>
```

## Carousel – druhý textový banner

```html
<section class="ag-hero">
  <img src="/user/documents/upload/realizacie/terenne-upravy.jpg" alt="" loading="lazy">
  <div>
    <small>02 / 04</small>
    <h2>Pevný základ krásnej záhrady.</h2>
    <p>Terénne úpravy pripravené na vaše plány.</p>
    <a href="/terenne-upravy/">Terénne úpravy →</a>
  </div>
</section>
```

## Carousel – tretí textový banner

```html
<section class="ag-hero">
  <img src="/user/documents/upload/realizacie/travniky.jpg" alt="" loading="lazy">
  <div>
    <small>03 / 04</small>
    <h2>Zelený trávnik začína správne.</h2>
    <p>Založenie aj starostlivosť o trávnik na mieru.</p>
    <a href="/travniky/">Trávniky →</a>
  </div>
</section>
```

## Carousel – štvrtý textový banner

```html
<section class="ag-hero">
  <img src="https://ar-garden.ai.studio/src/assets/images/service_irrigation_system_1794558417198.jpg" alt="" loading="lazy">
  <div>
    <small>04 / 04</small>
    <h2>Závlaha, ktorá myslí za vás.</h2>
    <p>Premyslené zavlažovanie pre zdravú záhradu.</p>
    <a href="/zavlahove-systemy/">Závlahové systémy →</a>
  </div>
</section>
```

## Uvítací text – celý obsah podľa návrhu bez pôvodných štatistík

```html
<section id="ag-about">
<div class="ag-about">
<div class="ag-about-img"><img loading="lazy" src='https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/img-title-argarden.png' alt="Záhrada od ARGarden" /></div>
<div class="ag-about-content">
<p class="ag-about-eyebrow">O nás</p>
<h2 class="ag-about-title">Záhradníctvo je pre nás viac než práca</h2>
<p class="ag-about-text">Sme tím nadšencov, ktorí veria, že každá záhrada má potenciál. Pomáhame ľuďom vytvárať krajšie, zdravšie a funkčnejšie vonkajšie priestory, v ktorých sa dobre žije. Spájame skúsenosti, odborné znalosti a lásku k prírode.</p>
<div class="ag-about-features">
<div class="ag-about-feature"><img loading="lazy" src='https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/leaf-argarden.png' alt="" /> <span><strong>Odbornosť</strong> a skúsenosti</span></div>
<div class="ag-about-feature"><img loading="lazy" src='https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/heart-argraden.png' alt="" /> <span><strong>Spoľahlivý partner</strong> od návrhu po údržbu</span></div>
<div class="ag-about-feature"><img loading="lazy" src='https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/team-argarden.png' alt="" /> <span><strong>Osobný prístup</strong> a férová komunikácia</span></div>
</div>
<a href="/nase-sluzby/" class="ag-about-btn">Naše služby <span aria-hidden="true">→</span></a></div>
</div>
</section>
```

## Banner 77 – nahradiť celý banner služieb

```html
<section class="adtl-sluzby"><p>Služby</p><h2>Čo pre vašu záhradu zabezpečíme</h2><a href="/nase-sluzby/">Všetky služby →</a><div class="adtl-sluzby-track"><a class="adtl-sluzby-row" href="/realizacia-zahrad/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/realizacie/realizacia.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Realizácia záhrad</h3><p>Kompletné riešenia od návrhu až po realizáciu.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/terenne-upravy/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/realizacie/terenne-upravy.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Terénne úpravy</h3><p>Zrovnanie terénu, výkopy, svahy a spevnené plochy.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/travniky/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/realizacie/travniky.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Trávniky</h3><p>Výsev, pokládka a profesionálna starostlivosť.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/zavlahove-systemy/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://ar-garden.ai.studio/src/assets/images/service_irrigation_system_1794558417198.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Závlahové systémy</h3><p>Premyslené zavlažovanie pre zdravú záhradu.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/jazierka-a-vodne-prvky/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://ar-garden.ai.studio/src/assets/images/service_garden_pond_1794558417354.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Jazierka a vodné prvky</h3><p>Prírodná krása, pokoj a harmónia vo vašej záhrade.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/zelene-strechy/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/realizacie/zelena-strecha.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Zelené strechy</h3><p>Ekologické a moderné riešenie pre vaše domy.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/3d-navrhy-a-vizualizacie/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://ar-garden.ai.studio/src/assets/images/service_3d_visualization_1794558416500.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>3D návrhy a vizualizácie</h3><p>Realistický pohľad na vašu budúcu záhradu.</p><span>Zistiť viac →</span></div></a>
<a class="adtl-sluzby-row" href="/udrzba-zahrad/"><div class="adtl-sluzby-media"><img loading="lazy" src="https://ar-garden.ai.studio/src/assets/images/service_garden_maintenance_1794558416394.jpg" alt=""></div><div class="adtl-sluzby-text"><h3>Údržba záhrad</h3><p>Pravidelná starostlivosť pre zdravú a krásnu záhradu.</p><span>Zistiť viac →</span></div></a>
</div></section>
<section id="ag-projects" class="ag-extra">
  <p>Realizácie</p>
  <h2>Skutočné záhrady, skutočné príbehy</h2>
  <h3>Overené projekty priebežne dopĺňame</h3>
  <p>V portfóliu zverejňujeme výhradne skutočné dokončené realizácie našej firmy. Aktuálne pripravujeme výber nových projektov. Radi vám ukážeme konkrétne postupy pri osobnej konzultácii.</p>
  <a href="/kontakty/">Dohodnúť konzultáciu →</a>
</section>
<section class="ag-extra">
  <p>Požičovňa techniky</p>
  <h2>Správny stroj na každú prácu.</h2>
  <p>Potrebujete techniku na jeden deň alebo na celý projekt? Pozrite si našu požičovňu a vyberte si vybavenie podľa práce, ktorú plánujete.</p>
  <a href="/pozicovna-naradia/">Prejsť do požičovne →</a>
<div class="ag-machines"><a href="/podna-freza-5800r--kultivator/"><img src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/shop/big/407_313-motorova-podna-freza-5800r.jpg?ff=1&amp;x=1024&amp;y=1024&amp;q=85&amp;ts=6ae1f121&amp;sg=38cb01fe" loading="lazy" alt=""><strong>Pôdna fréza 5800R (kultivátor)</strong><span>Detail →</span></a>
<a href="/billy-goat-profesionalny-vertikutator/"><img src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/shop/big/401_508-billy-goat-profesionalny-vertikutator.jpg?ff=1&amp;x=1024&amp;y=1024&amp;q=85&amp;ts=6ae1ee98&amp;sg=38cb01fe" loading="lazy" alt=""><strong>Billy Goat profesionálny vertikutátor</strong><span>Detail →</span></a>
<a href="/zakladac-travnika---spatna-freza/"><img src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/shop/big/425_514-image-1787835892380.jpg?ff=1&amp;x=1024&amp;y=1024&amp;q=85&amp;ts=6ae1f3ab&amp;sg=38cb01fe" loading="lazy" alt=""><strong>Zakladač trávnika – spätná fréza</strong><span>Detail →</span></a>
</div></section>
```

## Banner 60 – nahradiť celý stredový banner kategórií

```html
<section class="mainkat-tools-section"><p>E-shop AR GARDEN</p><h2>Nájdite náradie podľa práce</h2><a href="/eshop/">Navštíviť e-shop →</a><div class="mainkat-tools-grid">
<a class="mainkat-tool-card" href="/zahradne-rucne-naradie/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-rucne-naradie.png" alt=""><strong>Ručné náradie</strong></a>
<a class="mainkat-tool-card" href="/pily/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-noznice-a-pily.png" alt=""><strong>Nožnice a píly</strong></a>
<a class="mainkat-tool-card" href="/akumulatorovy-program/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-elektricke-naradie.png" alt=""><strong>Elektrické náradie</strong></a>
<a class="mainkat-tool-card" href="/zavlahove-systemy/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-zavlazovanie.png" alt=""><strong>Zavlažovanie</strong></a>
<a class="mainkat-tool-card" href="/zahradne-rucne-naradie/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-sekery-a-kladiva.png" alt=""><strong>Sekery a kladivá</strong></a>
<a class="mainkat-tool-card" href="/eshop/"><img loading="lazy" src="https://cdn.myshoptet.com/usr/808334.myshoptet.com/user/documents/upload/Kategorie/icon-ochranne-pomocky.png" alt=""><strong>Ochranné pomôcky</strong></a>
</div></section>
<section class="ag-extra">
  <p>Postup spolupráce</p>
  <h2>Jednoduchá cesta k vašej vysnívanej záhrade</h2>
  <div class="ag-steps">
    <article><h3>Konzultácia</h3>Preberieme vaše predstavy a možnosti.</article>
    <article><h3>Návrh riešenia</h3>Pripravíme plán na mieru.</article>
    <article><h3>Realizácia</h3>Postaráme sa o profesionálne vykonanie.</article>
    <article><h3>Starostlivosť</h3>Pomôžeme záhrade zostať krásnou aj v budúcnosti.</article>
  </div>
  <h2>Poďme vytvoriť vašu záhradu.</h2>
  <a href="/kontakty/">Kontaktujte nás →</a>
</section>
```
