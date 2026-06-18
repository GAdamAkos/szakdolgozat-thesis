@echo off
chcp 65001 >nul
cd /d "%~dp0program"

IF NOT EXIST .env (
  echo Nem talalhato .env fajl.
  echo Letrehozom a .env fajlt a .env.example alapjan.
  copy .env.example .env >nul
  echo.
  echo FONTOS: Nyisd meg a program\.env fajlt, es toltsd ki a Meta / WhatsApp adataiddal.
  echo Ezutan inditsd ujra ezt a fajlt.
  pause
  exit /b
)

IF NOT EXIST node_modules (
  echo node_modules nem talalhato, csomagok telepitese...
  npm install
)

echo WacApp backend inditasa...
npm start
pause
