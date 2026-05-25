param(
  [int]$Port = 3000
)

$env:PORT = $Port
Write-Host "Starting tradie-rescue on port $Port"
npm run dev -w tradie-rescue
