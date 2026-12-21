# AR Garden – titulná strana

Pred zmenami si ulož pôvodný obsah. V HEAD a BODY vymeň iba hash v existujúcich odkazoch. Carousel 01 je už vložený. Každý ďalší blok skopíruj do zdrojového HTML samostatne.

## HEAD

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Adatelier-sk/shoptet-klient-argarden@be09622a562ea48d7a3539cc2c5e20c2496a34fd/dist/style.min.css">
```

## BODY

```html
<script defer src="https://cdn.jsdelivr.net/gh/Adatelier-sk/shoptet-klient-argarden@be09622a562ea48d7a3539cc2c5e20c2496a34fd/dist/script.min.js"></script>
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

## Konkurenčné výhody

Štvrtá výhoda – Vyskúšajte pred kúpou. Popis – Najprv si požičiate, potom sa rozhodnete o kúpe.

## Uvítací text – celý obsah bez pôvodných štatistík

```html
<section id="ag-about" class="ag-about" aria-labelledby="ag-about-title">
  <div class="ag-story">
    <p>O nás</p>
    <h2 id="ag-about-title">Záhradníctvo je pre nás viac než práca</h2>
    <p>„Sme tím nadšencov, ktorí veria, že každá záhrada má potenciál. Pomáhame ľuďom vytvárať krajšie, zdravšie a funkčnejšie vonkajšie priestory, v ktorých sa dobre žije. Spájame skúsenosti, odborné znalosti a lásku k prírode.“</p>
    <ul>
      <li>Odbornosť a skúsenosti.</li>
      <li>Spoľahlivý partner od návrhu po údržbu.</li>
      <li>Osobný prístup a férová komunikácia.</li>
    </ul>
    <a href="/nase-sluzby/">Naše služby →</a>
  </div>
  <img src="/user/documents/upload/img-title-argarden.png" alt="Záhrada pri rodinnom dome – AR Garden, 10+ rokov skúseností" width="1536" height="1024" loading="lazy">
</section>
```

## Banner 77 – nahradiť celý banner služieb

```html
<section class="adtl-sluzby" id="ag-services">
  <div class="ag-services-head">
    <div><small>Služby</small><h2>Čo pre vašu záhradu zabezpečíme</h2></div>
    <a href="/nase-sluzby/">Všetky služby →</a>
  </div>
  <div class="ag-services-grid">
    <a href="/realizacia-zahrad/">
      <img src="/user/documents/upload/realizacie/realizacia.jpg" alt="" loading="lazy">
      <h3>Realizácia záhrad</h3>
      <p>Kompletné riešenia od návrhu až po realizáciu.</p>
      <span>Detail služby →</span>
    </a>
    <a href="/terenne-upravy/">
      <img src="/user/documents/upload/realizacie/terenne-upravy.jpg" alt="" loading="lazy">
      <h3>Terénne úpravy</h3>
      <p>Zrovnanie terénu, výkopy, svahy a spevnené plochy.</p>
      <span>Detail služby →</span>
    </a>
  </div>
  <div class="ag-services-grid">
    <a href="/travniky/">
      <img src="/user/documents/upload/realizacie/travniky.jpg" alt="" loading="lazy">
      <h3>Trávniky</h3>
      <p>Výsev, pokládka a profesionálna starostlivosť.</p>
      <span>Zistiť viac →</span>
    </a>
    <a href="/zavlahove-systemy/">
      <img src="https://ar-garden.ai.studio/src/assets/images/service_irrigation_system_1794558417198.jpg" alt="" loading="lazy">
      <h3>Závlahové systémy</h3>
      <p>Premyslené zavlažovanie pre zdravú záhradu.</p>
      <span>Zistiť viac →</span>
    </a>
    <a href="/jazierka-a-vodne-prvky/">
      <img src="https://ar-garden.ai.studio/src/assets/images/service_garden_pond_1794558417354.jpg" alt="" loading="lazy">
      <h3>Jazierka a vodné prvky</h3>
      <p>Prírodná krása, pokoj a harmónia vo vašej záhrade.</p>
      <span>Zistiť viac →</span>
    </a>
    <a href="/zelene-strechy/">
      <img src="/user/documents/upload/realizacie/zelena-strecha.jpg" alt="" loading="lazy">
      <h3>Zelené strechy</h3>
      <p>Ekologické a moderné riešenie pre vaše domy.</p>
      <span>Zistiť viac →</span>
    </a>
    <a href="/3d-navrhy-a-vizualizacie/">
      <img src="https://ar-garden.ai.studio/src/assets/images/service_3d_visualization_1794558416500.jpg" alt="" loading="lazy">
      <h3>3D návrhy a vizualizácie</h3>
      <p>Realistický pohľad na vašu budúcu záhradu.</p>
      <span>Zistiť viac →</span>
    </a>
    <a href="/udrzba-zahrad/">
      <img src="https://ar-garden.ai.studio/src/assets/images/service_garden_maintenance_1794558416394.jpg" alt="" loading="lazy">
      <h3>Údržba záhrad</h3>
      <p>Pravidelná starostlivosť pre zdravú a krásnu záhradu.</p>
      <span>Zistiť viac →</span>
    </a>
  </div>
</section>
```

## Banner 60 – kategórie, postup spolupráce a konzultácia

```html
<section id="mainkat-tools-section" class="mainkat-tools-section" aria-labelledby="ag-tools-title">
  <div class="ag-tools-head">
    <div>
      <small>E-shop AR GARDEN</small>
      <h2 id="ag-tools-title">Nájdite náradie podľa práce</h2>
    </div>
    <a href="/eshop/">Navštíviť e-shop</a>
  </div>
  <div class="mainkat-tools-grid">
    <a href="/zahradne-rucne-naradie/">Ručné náradie</a>
    <a href="/pily/">Nožnice a píly</a>
    <a href="/akumulatorovy-program/">Elektrické náradie</a>
    <a href="/zavlahove-systemy/">Zavlažovanie</a>
    <a href="/zahradne-rucne-naradie/">Sekery a kladivá</a>
    <a href="/eshop/">Ochranné pomôcky</a>
  </div>
</section>

<section class="ag-process" aria-labelledby="ag-process-title">
  <small>Postup spolupráce</small>
  <h2 id="ag-process-title">Jednoduchá cesta k vašej vysnívanej záhrade</h2>
  <ol class="ag-steps">
    <li><h3>Konzultácia</h3><p>Preberieme vaše predstavy a možnosti.</p></li>
    <li><h3>Návrh riešenia</h3><p>Pripravíme plán na mieru.</p></li>
    <li><h3>Realizácia</h3><p>Postaráme sa o profesionálne vykonanie.</p></li>
    <li><h3>Starostlivosť</h3><p>Pomôžeme záhrade zostať krásnou aj v budúcnosti.</p></li>
  </ol>
</section>

<section class="ag-consult" aria-labelledby="ag-consult-title">
  <h2 id="ag-consult-title">Poďme vytvoriť vašu záhradu.</h2>
  <p>Povedzte nám o vašom pozemku alebo projekte. Pripravíme vecný návrh postupu bez zbytočných záväzkov.</p>
  <div>
    <a href="/kontakty/">Mám záujem o konzultáciu</a>
    <a href="/realizacia-zahrad/">Realizácia záhrad</a>
  </div>
</section>
```
