@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting EcoWatt AI at http://localhost:8443
call npm run dev
