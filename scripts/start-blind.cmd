@echo off
if "%1"=="" (
  set PORT=3003
) else (
  set PORT=%1
)
echo Starting blind-drop on port %PORT%
set PORT=%PORT%
npm run dev -w blind-drop
