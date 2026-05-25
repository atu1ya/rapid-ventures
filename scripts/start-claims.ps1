param(
  [int]$Port = 3002
)

$env:PORT = $Port
Write-Host "Starting claims-court on port $Port"
npm run dev -w claims-court
