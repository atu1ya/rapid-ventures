@echo off
if "%1"=="" (
  set PORT=3000
) else (
  set PORT=%1
)
echo Starting tradie-rescue on port %PORT%
set PORT=%PORT%
npm run dev -w tradie-rescue
