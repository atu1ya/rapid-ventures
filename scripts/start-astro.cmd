@echo off
if "%1"=="" (
  set PORT=3001
) else (
  set PORT=%1
)
echo Starting astro-insights on port %PORT%
set PORT=%PORT%
npm run dev -w astro-insights
