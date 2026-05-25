@echo off
if "%1"=="" (
  set PORT=3002
) else (
  set PORT=%1
)
echo Starting claims-court on port %PORT%
set PORT=%PORT%
npm run dev -w claims-court
