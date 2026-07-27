$ErrorActionPreference = 'Stop'

$packageRoot = Split-Path -Parent $PSScriptRoot
$llmDirectory = Join-Path $packageRoot 'runtime\llama'
$serverPath = Join-Path $llmDirectory 'llama-server.exe'
$bundledModelPath = Join-Path $packageRoot 'models\qwen2.5-3b-instruct-q4_k_m.gguf'
$modelPath = $bundledModelPath
$port = 18137
$apiKey = 'jtt-local-only-7d1a26'
$runtimeDirectory = Join-Path $packageRoot 'runtime\state'
$pidPath = Join-Path $runtimeDirectory 'server.pid'
$logPath = Join-Path $runtimeDirectory 'server.log'

function Show-ErrorMessage([string] $message) {
    Add-Type -AssemblyName PresentationFramework
    [System.Windows.MessageBox]::Show($message, 'Japanese Tube Tutor', 'OK', 'Error') | Out-Null
}

try {
    if (-not (Test-Path -LiteralPath $serverPath)) {
        throw "Не найден сервер модели:`n$serverPath"
    }
    if (-not (Test-Path -LiteralPath $modelPath)) {
        throw "Не найдена модель Qwen:`n$modelPath"
    }

    New-Item -ItemType Directory -Path $runtimeDirectory -Force | Out-Null
    $headers = @{ Authorization = "Bearer $apiKey" }
    $alreadyRunning = $false
    try {
        Invoke-RestMethod -Uri "http://127.0.0.1:$port/health" -Headers $headers -TimeoutSec 1 | Out-Null
        $alreadyRunning = $true
    } catch {
        $alreadyRunning = $false
    }

    if (-not $alreadyRunning) {
        $arguments = @(
            '-m', $modelPath,
            '--alias', 'qwen-local',
            '--host', '127.0.0.1',
            '--port', "$port",
            '--ctx-size', '4096',
            '--parallel', '1',
            '--threads', '8',
            '--cache-ram', '0',
            '--api-key', $apiKey,
            '--no-ui',
            '--offline',
            '--log-file', $logPath
        )
        $process = Start-Process -FilePath $serverPath -ArgumentList $arguments -WorkingDirectory $llmDirectory -WindowStyle Hidden -PassThru
        Set-Content -LiteralPath $pidPath -Value $process.Id -Encoding ascii

        $ready = $false
        for ($attempt = 0; $attempt -lt 50; $attempt += 1) {
            Start-Sleep -Milliseconds 300
            if ($process.HasExited) {
                throw "Сервер Qwen неожиданно завершился. Журнал:`n$logPath"
            }
            try {
                Invoke-RestMethod -Uri "http://127.0.0.1:$port/health" -Headers $headers -TimeoutSec 1 | Out-Null
                $ready = $true
                break
            } catch {
                # Модель ещё загружается.
            }
        }
        if (-not $ready) {
            throw "Qwen не успела запуститься. Журнал:`n$logPath"
        }
    }

    Start-Process 'https://www.youtube.com/'
} catch {
    Show-ErrorMessage $_.Exception.Message
    exit 1
}
