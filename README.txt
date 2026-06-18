WacApp CD / digitális melléklet
================================

A melléklet tartalma:

1. szakdolgozat/
   A szakdolgozat PDF-változata és LaTeX-forrása.

2. program/
   A WacApp rendszer forráskódja és a futtatáshoz szükséges projektfájlok.

3. tesztadatok/
   Teszteléshez mellékelt adatbázis és kapcsolódó tesztállományok.

4. dokumentacio/
   A melléklethez és a program futtatásához tartozó útmutatók.

Gyors indítás Windows alatt:

1. Nyisd meg a program/.env.example fájlt.
2. Hozz létre belőle program/.env néven saját konfigurációs fájlt.
3. Töltsd ki a saját Meta / WhatsApp API adataiddal.
4. Futtasd a START_APP_WINDOWS.bat fájlt.
5. A webhook helyi teszteléséhez nyilvános HTTPS cím szükséges. Ehhez használható például az ngrok, amely külső szoftver, ezért nem része a mellékletnek. Az ngrok ingyenesen letölthető a hivatalos weboldaláról, és külön telepítendő. A fejlesztés és tesztelés során használt csomag: ngrok v3 stable, Windows amd64 változat.
6. A létrehozott nyilvános HTTPS URL + /webhook címet kell megadni a Meta Developer webhook beállításainál.

Részletes útmutató:

dokumentacio/CD_hasznalati_utmutato.txt
program/README_FUTTATAS.txt

Biztonsági megjegyzés:

A melléklet nem tartalmaz valódi API-tokeneket, jelszavakat, Meta hozzáférési kulcsokat vagy aktív session adatokat. Ezeket a felhasználónak saját környezetében kell megadnia.
