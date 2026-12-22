# AR Garden | Shoptet Classic

Spusti npm install a npm run build (Python 3, Node a esbuild). Pred publikovaním skontroluj oba súbory v dist. Vývojová vetva feat/homepage. Zmeny do main cez schválený PR.

## Testovacia titulná strana

Ulož si pôvodné HTML. V editore uprav len hash existujúcich odkazov podľa head.html a body.html. Predošlá verzia f58924d5b7631e716ea568f4dbb2d335c6121cf2. Pri návrate obnov aj pôvodný obsah bannerov.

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

Všetky stránky so štandardným headerom Classic používajú rovnakú hlavnú navigáciu podľa mock-upu (vrátane požičovne, kategórií, detailov produktov, vyhľadávania a košíka). E-shop (/eshop/) je medzi Domov a O nás; lupa na všetkých stránkach otvára pôvodný vyhľadávací formulár vycentrovaný pod hlavným riadkom. Na všetkých stránkach so štandardným headerom je pôvodný košík (aj prázdny) a odkaz na účet v hlavnom riadku; na mobile sa zobrazujú ako ikony. Ak stránka objednávkového procesu nemá štandardnú navigation-wrapper, zachováva sa systémová hlavička. Pri nasadení over živé vyhľadávanie, účet, košík a objednávkové kroky.

## Služby

V shoptet/sluzby/ je deväť samostatných HTML súborov. Do existujúcej stránky s rovnakou adresou vlož celý obsah príslušného súboru v režime zdrojového HTML. Najprv vlož osem detailov, potom nase-sluzby.html (prehľad). V detailoch je natívny kontaktný formulár #FORM[code=contact]#; JavaScript predvyplní názov služby v prázdnej správe, používateľ ju môže upraviť. Odosielanie a súhlasy zostávajú v Shoptete. Samostatné políčko telefón a výber služby z mock-upu nie sú pridané. Fotogaléria používa jednu existujúcu fotku každej služby, ako v mock-upe. Štyri WebP obrázky sú uložené v assets/images/services/ a štyri fotografie odkazujú na existujúce Shoptet CDN. Pred produkčným prechodom na Shoptet CDN presuň aj WebP súbory a uprav ich URL v HTML. Over všetkých deväť stránok, odkazy, zobrazenie formulárov a doručenie jednej testovacej správy so schválením používateľa.

## Footer

Nahraď samostatné textové bannery v pätičke obsahom zo shoptet/footer/: banner-66.html (značka), banner-69.html (navigácia), banner-72.html (internetový obchod a pôvodné zákaznícke odkazy), banner-75.html (kontakt). Po vložení všetkých štyroch blokov JavaScript presunie zoznam zákazníckych odkazov do spodného riadka spolu s pôvodným ovládaním cookies. Zachováva sa copyright a podpis Shoptetu. Stránka /doprava-a-platba/ v čase kontroly vracia 404; pôvodný odkaz je zachovaný, článok treba obnoviť. E-shop odkazuje na /eshop/.

## Požičovňa náradia

Na /pozicovna-naradia/ nahraď celý horný popis kategórie obsahom shoptet/pozicovna-naradia.html (bez starého CSS, JS a carouselu služieb). Natívny H1, filter, radenie, ceny, dostupnosť, produktové odkazy, košík a stránkovanie zostávajú v Shoptete. Nový dizajn sa aktivuje len s #ag-rental-intro v tejto kategórii. Duplicitná sekcia Najpredávanejšie je v tejto kategórii skrytá. Zámerne sa nepridáva jednotka /deň ani nový rezervačný formulár bez potvrdenia cenových a rezervačných pravidiel. Over dostupnosť, filtrovanie, stránkovanie a produkty na živom e-shope.

## Detail produktu a prenájmu

Všetky štandardné produktové detaily Classic používajú natívnu galériu, H1, krátky a dlhý popis, cenu, dostupnosť, varianty, množstvo, košík a diskusiu v dizajne AR Garden. V požičovni sa navyše zobrazuje nezáväzný dopyt s termínom a orientačným výpočtom začatých 24-hodinových cyklov (iba pre jednoznačne zobrazenú cenu v EUR/deň). Minimálna dĺžka vychádza z natívneho minima množstva. Dopyt otvorí existujúci formulár Otázka na predajcu; do prázdnej správy v Colorboxe doplní termín, stroj a odhad. Nevytvára rezerváciu a neposiela formulár automaticky. Kauciu, dopravu a skutočnú dostupnosť musí potvrdiť predajca. Pred produkciou over reálny modal a doručenie dopytu so súhlasom používateľa.

## Výpis strojov podľa mockupu

Požičovňa má celoplošný trojstĺpcový katalóg (2/1 stĺpec na menších šírkach), natívne ceny a dostupnosť, fotografie v pomere 4:3 a odkaz Detail namiesto priameho pridania do košíka z výpisu. Natívny nákupný formulár zostáva na detaile. Cenový filter a radenie zostávajú v Shoptete. Všetkých 28 produktov malo pri kontrole jednotku deň; prípona sa dopĺňa pri príznaku prenájom, iba ak ju Shoptet sám nezobrazí. Pri zmene sortimentu udržuj jednotky prenajímaných produktov konzistentné. Krátke popisy zapni v Nastavenia → Produkty → Zobrazenie → Zobrazenie kategórií; štýly a presun existujúceho .p-desc sú pripravené. Neťaháme popisy z jednotlivých detailov pri vykreslení katalógu. Skript sa znovu inicializuje na natívne udalosti načítania produktov; platí aj na ďalších stranách bez úvodného HTML.

Kategórie E-shopu používajú rovnaký katalógový layout ako požičovňa (3/2/1 stĺpce). Predajné ceny, dostupnosť, príznaky, formuláre košíka a odkazy zostávajú natívne; režim prenájmu sa aplikuje výlučne v kategórii požičovne. Podkategórie sú kompaktné vodorovné karty s obrázkom 80 × 80 px, názvom a šípkou (3/2/1 stĺpce). Strom kategórií je rozbaľovací.
