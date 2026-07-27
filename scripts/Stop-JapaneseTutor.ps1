$ErrorActionPreference = 'SilentlyContinue'

$packageRoot = Split-Path -Parent $PSScriptRoot
$runtimeDirectory = Join-Path $packageRoot 'runtime\state'
$pidPath = Join-Path $runtimeDirectory 'server.pid'
$expectedServer = Join-Path $packageRoot 'runtime\llama\llama-server.exe'

if (-not (Test-Path -LiteralPath $pidPath)) {
    exit 0
}

$serverPid = [int](Get-Content -LiteralPath $pidPath -Raw)
$process = Get-Process -Id $serverPid -ErrorAction SilentlyContinue
if ($process -and $process.Path -eq $expectedServer) {
    Stop-Process -Id $serverPid
}
Remove-Item -LiteralPath $pidPath -Force
