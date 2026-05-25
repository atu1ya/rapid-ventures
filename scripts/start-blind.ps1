param(
  [int]$Port = 3003
)

$env:PORT = $Port
Write-Host "Starting blind-drop on port $Port"
npm run dev -w blind-drop
