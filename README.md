# Florbal – online verze (diváci, velká tabule, OBS, ovládání z mobilu)

Soubory:
- `index.html` – celá aplikace
- `pruvodce.html` – průvodce nastavením (otevírá se i v aplikaci v záložce Průvodce)
- `config.js` – sem vložíš údaje z Firebase
- `database.rules.json` – pravidla databáze (do Firebase)

Vše je zdarma: **GitHub Pages** (hosting stránky) + **Firebase Realtime Database** (tarif Spark, přenos stavu).

## 1. Firebase (asi 10 minut)
1. Na https://console.firebase.google.com přidej projekt (např. „florbal-turnaj“), analytiku vypni.
2. **Build → Realtime Database → Create database**. Zvol region v Evropě a „locked mode“.
3. Záložka **Rules**: vlož obsah `database.rules.json`, přepiš `ZDE_DEJ_SVUJ_EMAIL@example.com` svým e-mailem a dej **Publish**.
   Číst smí každý (diváci), zapisovat jen přihlášený účet s tímto e-mailem.
4. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable**.
   Pak záložka **Users → Add user**: tvůj e-mail a heslo (to používá rozhodčí).
5. V záložce **Data** u databáze zkopíruj adresu (`https://…firebasedatabase.app`).
6. **Project settings (ozubené kolo) → General → Web API Key** zkopíruj klíč.
7. Oba údaje vlož do `config.js`:
   ```js
   window.FLORBAL_CFG = { dbUrl: "https://…firebasedatabase.app", apiKey: "AIza…" };
   ```
   (Web API Key není tajný, chrání to pravidla z kroku 3.)

## 2. GitHub Pages
1. Účet na https://github.com → **New repository** (veřejné, např. `florbal`).
2. **Add file → Upload files**: nahraj `index.html` a `config.js`.
3. **Settings → Pages → Deploy from a branch → main / root → Save**.
4. Za minutu je stránka na `https://TVUJ-UCET.github.io/florbal/`.

## 3. Používání
- **Rozhodčí** otevře stránku, v **Nastavení → Online** se přihlásí e-mailem a heslem. Od té chvíle se vše odesílá automaticky. V Nastavení jsou i hotové odkazy.
- **Diváci (mobil):** `…/florbal/?mode=view` – živé skóre, čas, tabulky a výsledky, jen ke čtení.
- **Velká tabule (TV, notebook):** `…/florbal/?mode=view&board=1` – celoobrazovková tabule.
- **Přehled pro diváky:** na telefonu se otevře záložka *Přehled*: živý zápas, všechny zápasy s časy a výsledky, výběr „Můj tým“ (zapamatuje se v telefonu) s časem jeho dalšího zápasu.
- **Automatický přechod:** po konci posledního dílu se výsledek za nastavený počet sekund uloží a načte se další zápas (jde zrušit nebo vypnout v Nastavení; nerozhodné zápasy o umístění se samy neukládají).
- **Dvě hřiště (dva zápasy najednou):** Nastavení → Počet hřišť → 2. Nahoře v časomíře přepínáš *Hřiště 1 / Hřiště 2*, každé má vlastní zápas, čas, skóre, vyloučení i zpět a časovače běží současně. Tlačítkem **📺 do streamu** vybereš, které hřiště se vysílá: OBS překryv `?mode=overlay` se přepne samo. Pro dvě samostatné scény v OBS jsou pevné odkazy `?mode=overlay&court=1` a `&court=2` (tabule `?mode=view&board=1&court=1|2`). Diváci vidí v Přehledu obě hřiště.
- **Aplikace na plochu (PWA):** stránka jde nainstalovat jako aplikace. Android / Chrome: tlačítko **📲 Na plochu** v záhlaví (nebo nabídka ⋮ → Nainstalovat aplikaci). iPhone / iPad: Safari → Sdílet → Přidat na plochu. Divácký odkaz `?mode=view` nainstalovaný na plochu se otevírá rovnou jako Přehled. Po prvním načtení se otevře i bez připojení (data turnaje ale potřebují internet). K tomu je potřeba nahrát i soubory `sw.js`, `manifest.webmanifest` a `icon-*.png`, `apple-touch-icon.png`.
- **Obě hřiště najednou:** velké tlačítko **▶ Spustit obě hřiště** (zkratka Shift+Mezerník) spustí / zastaví oba časovače. Boční nabídka **⏱ Hřiště** na pravém okraji umožní spustit nebo zastavit každé hřiště zvlášť bez přepínání.
- **Vlastní předvolby zápasu:** v Nastavení nastav třetiny, délku a prodloužení, napiš název a klikni *Uložit jako předvolbu*. Objeví se v nabídce kategorie nad časomírou (★).
- **Přehled mezi zápasy ve streamu:** v OBS překryvu se před začátkem zápasu (čas na startu, 0:0, stojí) ukáže panel s příštím zápasem a odpočtem, posledními výsledky a tabulkami, při 2 hřištích i stavem druhého hřiště. Po spuštění času zmizí. Tlačítko **📺 Přehled** nad časomírou přepíná auto / zapnutý / vypnutý.
- **Správný další zápas pro každé hřiště:** nabídka „Další zápas pro hřiště N“ vybírá nejbližší neodehraný zápas, který nehraje druhé hřiště a ve kterém nehraje tým z druhého hřiště. Tlačítko **Načíst** ho načte. Přepnutí na prázdné hřiště načte jeho další zápas samo (volba „Volný zápas“ to vypne) a po uložení výsledku se načte další správný zápas.
- **Skupiny na hřištích:** při 2 hřištích hraje ve výchozím nastavení skupina A na hřišti 1 a skupina B na hřišti 2 (Nastavení → Skupiny a hřiště, jde prohodit nebo vypnout). „Další zápas“ pro hřiště se bere jen z jeho skupiny; zápasy o umístění přijdou na řadu, až jsou obě skupiny dohrané. V Přehledu je u zápasu uvedeno hřiště.
- **Loga týmů:** Nastavení → *Loga týmů*: u každého klubu klikni *Nahrát* a vyber obrázek. Logo platí pro všechny týmy klubu (BLACK / WHITE / Red…), zmenší se samo a přes cloud se dostane k divákům i do OBS. Ukáže se na tabuli, v liště OBS, v tabulkách a v přehledu mezi zápasy. Logo Florbal Sokolov je vestavěné.
- **Datum turnaje:** v Nastavení nastav *Datum turnaje* (z PDF se vyplní samo po „Použít rozpis“). Odpočty pak ukazují „zítra v 09:00“ nebo „14. 12. v 09:00“ místo chybného „mělo začít před 700 min“. Bez data se počítá k času dnes.
- **Více rozhodčích:** každý má vlastní účet (Authentication → Users). V Nastavení → Online → *Více rozhodčích* zadej jejich e-maily, aplikace vytvoří pravidla pro Firebase (Rules → Publish). Ovládá vždy jedno zařízení; ostatní jen sledují a převezmou ovládání tlačítkem nahoře. Po převzetí se předchozí zařízení samo přepne do sledování.
- **Ovládání z mobilu:** otevři stejnou stránku na telefonu a přihlas se. Ovládat má vždy jen jedno zařízení.
- **OBS překryv:** `…/florbal/?mode=overlay` – pruh se skóre a časem s průhledným pozadím.
- Zálohu dat a obnovu z cloudu najdeš v Nastavení (Online: „Poslat vše do cloudu“, „Načíst stav z cloudu“).

## 4. Přenos videa (YouTube + OBS)
1. YouTube kanál ověř telefonem a zapni živé vysílání (první povolení trvá až 24 h).
2. V YouTube Studiu vytvoř vysílání s viditelností **Neveřejné** a zkopíruj klíč streamu.
3. V OBS: Nastavení → Vysílání → YouTube (klíč). Zdroje: kamera + **Prohlížeč** s URL překryvu `?mode=overlay`, šířka 1920, výška 1080.
4. Odkaz na neveřejné vysílání pošli rodičům. U dětí si předem ověř souhlas rodičů.
- Alternativa bez počítače: YouTube aplikace v telefonu (video), překryv se skóre pak nebude.

## Poznámky
- Do cloudu se ukládají jen názvy týmů, rozpis, výsledky a stav časomíry (žádné osobní údaje).
- Zdarma tarif Firebase Spark: 1 GB uložení a 10 GB přenosu měsíčně, pro turnaj s mnoha diváky bohatě stačí.
- Divák může mít čas o zlomek sekundy posunutý (vychází z hodin zařízení).
- Bez vyplněného `config.js` běží aplikace jen offline v jednom prohlížeči.

- **Rozpis z odkazu:** v záložce Rozpis lze vložit URL na PDF nebo webovou stránku s rozpisem; aplikace ho stáhne a vyčte (pokud web nepovolí přímé načtení, použije se veřejný proxy).

- **Sledování zápasu a YouTube (diváci):** v Přehledu (`?mode=view`) je karta „Sledovat zápas“ s výběrem zápasu (nebo automaticky živý/další) a tlačítkem „Sledovat na YouTube“. Odkaz se zadává v Nastavení → YouTube stream.

- **Nastavení je rozdělené do záložek:** Turnaj · Časomíra · Hřiště · Týmy a loga · Zvuk a vzhled · Online a stream · Data. Odkaz na YouTube je v záložce „Online a stream“.
