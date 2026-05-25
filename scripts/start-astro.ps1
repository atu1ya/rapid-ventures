param(
  [int]$Port = 3001
)

$env:PORT = $Port
Write-Host "Starting astro-insights on port $Port"
npm run dev -w astro-insights
