# AR Garden | Shoptet Classic

Spusti npm install a npm run build (Python 3, Node a esbuild). Pred publikovaním skontroluj oba súbory v dist. Vývojová vetva feat/homepage. Zmeny do main cez schválený PR.

## Testovacia titulná strana

Ulož si pôvodné HTML. V editore uprav len hash existujúcich odkazov podľa head.html a body.html. Predošlá verzia 80a2171900fcc3ba3dc0ef3d39d478386f56a01c. Pri návrate obnov aj pôvodný obsah bannerov.

Všetky HTML súbory nižšie sú v shoptet/. V editore zdrojového HTML vždy nahrádzajú celý obsah konkrétneho bloku.

1. Carousel 01 už je vložený. Pridaj samostatné textové bannery carousel-02 až carousel-04.
2. Uvítací text nahraď súborom uvitaci-text.html. Pôvodný blok obsahuje aj štatistiky, ktoré návrh neobsahuje. Ak ich chceš ponechať, pri úprave ich zachovaj.
3. Banner služieb č. 77 nahraď obsahom banner-77.html. Realizácie a požičovňa sú už súčasťou bannera. Ak máš vložené všetky služby, stačí za ne pridať realizacie-pozicovna.html iba raz.
4. Stredový banner kategórií č. 60 nahraď obsahom banner-60.html. Postup spolupráce a kontakt sú už súčasťou tohto bannera.
5. Posledná konkurenčná výhoda má znieť „Vyskúšajte pred kúpou“ a „Najprv si požičiate, potom sa rozhodnete o kúpe.“

Súbory za-sluzby a za-kategorie sú staršie čiastkové bloky. Nevkladaj ich druhýkrát. Štyri fotky služieb sú zatiaľ na ar-garden.ai.studio. Pred produkciou ich presuň na Shoptet a aktualizuj odkazy. Pre kategórie bez vlastnej adresy sú dočasne použité najbližšie sekcie. Over odkazy, mobilné menu, carousel, vyhľadávanie, košík, cookies a konzolu na e-shope.

## O nás

Vytvor stránku O nás s adresou /o-nas/ a vlož shoptet/o-nas.html do zdrojového HTML. Pred zmenou odkazu na titulnej strane over funkčnosť novej adresy. V uvítacom texte zmeň tlačidlo podľa shoptet/uvitaci-text.html. Navigácia odkazuje priamo na /o-nas/ nezávisle od tlačidla v uvítacom texte a rešpektuje aj existujúcu položku Shoptetu.

## Kontakty

Na existujúcej stránke /kontakty/ nahraď celý HTML obsah súborom shoptet/kontakty.html. Značka #FORM[code=contact]# vloží natívny formulár Shoptetu vrátane súhlasu a validácie. Telefón a adresa sú prevzaté z doterajšej stránky. Po vložení skontroluj vykreslenie a prijatie testovacej správy so schválením používateľa.

## Hlavička

Prezentačné stránky (úvodná stránka a články typu type-page) používajú hlavičku podľa mock-upu s textovým logom, šiestimi položkami, tlačidlom E-shop a mobilným menu. Odkazy smerujú na existujúce Shoptet adresy vrátane /realizacie/. Tlačidlo E-shop vedie na /eshop/ v rovnakej karte. Kategórie, produkty, vyhľadávanie, košík a objednávka majú naďalej natívnu nákupnú navigáciu Classic. Pôvodný header aj horná lišta zostávajú v DOM; na prezentačných stránkach sa skryjú až po vytvorení novej navigácie.
