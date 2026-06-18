WacApp futtatási útmutató
=========================

1. Szükséges környezet
----------------------

A program futtatásához szükséges:

- Node.js környezet
- npm csomagkezelő
- Meta Developer fiók
- WhatsApp Business API / Cloud API beállítások
- nyilvános HTTPS cím a webhook helyi teszteléséhez

A nyilvános HTTPS cím létrehozásához használható például az ngrok. Az ngrok külső szoftver, ezért nem része a mellékletnek. Ingyenesen letölthető a hivatalos weboldaláról, és külön telepítendő. A fejlesztés és tesztelés során használt csomag: ngrok v3 stable, Windows amd64 változat.

2. Csomagok telepítése
----------------------

A program mappában futtasd:

    npm install

Ha a node_modules mappa már szerepel a mellékletben, a program egyes gépeken telepítés nélkül is elindulhat. Ha sqlite3 vagy más natív modul hibát jelez, futtasd újra az npm install parancsot.

3. Környezeti változók beállítása
---------------------------------

A program mappában található .env.example fájlból hozz létre egy .env fájlt:

    .env.example -> .env

A .env fájlban meg kell adni a saját környezethez tartozó értékeket, például:

    PORT=3000
    PUBLIC_BASE_URL=https://SAJAT-NYILVANOS-HTTPS-CIM
    VERIFY_TOKEN=sajat_verify_token
    APP_SECRET=meta_app_secret
    ACCESS_TOKEN=meta_access_token
    PHONE_NUMBER_ID=whatsapp_phone_number_id
    WABA_ID=whatsapp_business_account_id
    SESSION_SECRET=sajat_session_secret

Biztonsági okból valódi tokenek, jelszavak és titkos kulcsok nem szerepelnek a mellékletben.

4. Backend indítása
-------------------

A program mappából indítható:

    node app.js

vagy:

    npm start

Windows alatt a melléklet gyökerében található START_APP_WINDOWS.bat is használható.

5. Webhookhoz szükséges nyilvános HTTPS cím
-------------------------------------------

A Meta webhook működéséhez nyilvános HTTPS callback URL szükséges. Helyi fejlesztésnél ezt egy külső tunneling eszköz tudja biztosítani. Ilyen eszköz például az ngrok, amely külön telepítendő és a hivatalos weboldaláról tölthető le. A dolgozat fejlesztése és tesztelése során az ngrok v3 stable, Windows amd64 változatát használtam.

Példa külön telepített ngrok használatára:

    ngrok http 3000

Az indítás után kapott HTTPS címet kell megadni a .env fájl PUBLIC_BASE_URL mezőjében, valamint a Meta Developer felületen webhook callback URL-ként /webhook végződéssel.

Példa:

    https://pelda-nyilvanos-cim/webhook

A Verify Token mezőbe ugyanazt az értéket kell írni, mint a .env fájl VERIFY_TOKEN értéke.

6. Meta Developer beállítások
-----------------------------

A Meta Developer felületen ellenőrizni kell:

- az alkalmazás WhatsApp Business API beállításait,
- a Phone Number ID értéket,
- az Access Token érvényességét,
- a webhook callback URL-t,
- a Verify Token egyezését,
- a webhook események feliratkozását.

7. Admin felület elérése
------------------------

Helyi futtatásnál a backend alapértelmezett címe:

    http://localhost:3000

A főbb HTML oldalak a public mappában találhatók, és a szerver statikus fájlkiszolgálásán keresztül érhetők el.

Példák:

    http://localhost:3000/login.html
    http://localhost:3000/index.html
    http://localhost:3000/conv.html
    http://localhost:3000/filter.html

8. Gyakori hibák
----------------

- Ha sqlite3 / node_sqlite3.node hibát kapsz: futtasd a program mappában az npm install parancsot.
- Ha a webhook ellenőrzés sikertelen: ellenőrizd a VERIFY_TOKEN egyezését.
- Ha nem érkezik webhook: ellenőrizd, hogy a nyilvános HTTPS cím működik-e, és a Meta callback URL helyesen van-e beállítva.
- Ha nem megy az üzenetküldés: ellenőrizd az ACCESS_TOKEN és PHONE_NUMBER_ID értékét.
- Ha sablonüzenet nem megy: ellenőrizd, hogy a sablon jóvá van-e hagyva a Meta felületén.

9. Megjegyzés
-------------

A melléklet oktatási és szakdolgozati bemutatási célra készült. Éles környezetben további biztonsági, naplózási, jogosultságkezelési és üzemeltetési beállítások szükségesek.
