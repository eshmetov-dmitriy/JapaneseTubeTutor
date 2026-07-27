param(
    [switch] $SkipModel
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$packageRoot = Split-Path -Parent $PSScriptRoot
$runtimeRoot = Join-Path $packageRoot 'runtime'
$downloadRoot = Join-Path $runtimeRoot 'downloads'
$llamaTarget = Join-Path $runtimeRoot 'llama'
$pythonTarget = Join-Path $runtimeRoot 'python'
$modelsTarget = Join-Path $packageRoot 'models'
$dictionaryTarget = Join-Path $packageRoot 'extension\dictionary'
$dictionaryBuilder = Join-Path $PSScriptRoot 'build_jmdict.py'

$modelName = 'qwen2.5-3b-instruct-q4_k_m.gguf'
$modelPath = Join-Path $modelsTarget $modelName
$modelUrl = 'https://huggingface.co/Qwen/Qwen2.5-3B-Instruct-GGUF/resolve/main/qwen2.5-3b-instruct-q4_k_m.gguf?download=true'
$modelSha256 = '626b4a6678b86442240e33df819e00132d3ba7dddfe1cdc4fbb18e0a9615c62d'

$pythonUrl = 'https://www.python.org/ftp/python/3.12.10/python-3.12.10-embed-amd64.zip'
$pythonSha256 = '4acbed6dd1c744b0376e3b1cf57ce906f9dc9e95e68824584c8099a63025a3c3'

function Write-Step([string] $message) {
    Write-Host "`n==> $message" -ForegroundColor Cyan
}

function Download-File([string] $url, [string] $destination, [string] $label) {
    $curl = Get-Command 'curl.exe' -ErrorAction SilentlyContinue
    if (-not $curl) {
        throw 'Не найден curl.exe. Нужна Windows 10/11 с установленными системными обновлениями.'
    }

    Write-Host "Скачивание: $label"
    & $curl.Source -L --fail --retry 3 --retry-delay 2 --output $destination $url
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $destination)) {
        throw "Не удалось скачать: $label"
    }
    if ((Get-Item -LiteralPath $destination).Length -eq 0) {
        throw "Сервер вернул пустой файл: $label"
    }
}

function Assert-Sha256([string] $path, [string] $expected, [string] $label) {
    $actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $path).Hash.ToLowerInvariant()
    if ($actual -ne $expected.ToLowerInvariant()) {
        throw "Не совпала контрольная сумма: $label`nОжидалось: $expected`nПолучено: $actual"
    }
}

function Reset-Directory([string] $path) {
    if (Test-Path -LiteralPath $path) {
        Remove-Item -LiteralPath $path -Recurse -Force
    }
    New-Item -ItemType Directory -Path $path -Force | Out-Null
}

try {
    New-Item -ItemType Directory -Path $downloadRoot, $modelsTarget -Force | Out-Null

    $driveRoot = [IO.Path]::GetPathRoot($packageRoot)
    $driveInfo = New-Object IO.DriveInfo($driveRoot)
    if (-not $SkipModel -and $driveInfo.AvailableFreeSpace -lt 3GB) {
        throw 'Для установки требуется не менее 3 ГБ свободного места.'
    }

    Write-Step 'Установка CPU-сервера llama.cpp'
    $releaseResponse = Invoke-WebRequest -UseBasicParsing -Uri 'https://api.github.com/repos/ggml-org/llama.cpp/releases/latest' -Headers @{ 'User-Agent' = 'JapaneseTubeTutor-Installer' } -TimeoutSec 30
    $releaseText = [string] $releaseResponse.Content
    if ([string]::IsNullOrWhiteSpace($releaseText)) {
        throw 'GitHub вернул пустой ответ со списком файлов llama.cpp.'
    }
    try {
        $release = $releaseText | ConvertFrom-Json
    } catch {
        throw 'GitHub вернул повреждённый ответ со списком файлов llama.cpp.'
    }

    $llamaAsset = @($release.assets) | Where-Object { $_.name -match '^llama-b\d+-bin-win-cpu-x64\.zip$' } | Select-Object -First 1
    if (-not $llamaAsset -or [string]::IsNullOrWhiteSpace([string] $llamaAsset.browser_download_url)) {
        throw 'В последнем релизе llama.cpp не найдена CPU-сборка для Windows x64.'
    }

    $llamaZip = Join-Path $downloadRoot 'llama-win-cpu-x64.zip'
    Download-File ([string] $llamaAsset.browser_download_url) $llamaZip ([string] $llamaAsset.name)
    $publishedDigest = [string] $llamaAsset.digest
    if ($publishedDigest -match '^sha256:([0-9a-fA-F]{64})$') {
        Assert-Sha256 $llamaZip $Matches[1] 'llama.cpp'
    } else {
        Write-Warning 'GitHub не опубликовал SHA-256 для этого архива; используется защищённое HTTPS-соединение.'
    }

    $llamaExtract = Join-Path $downloadRoot 'llama-extracted'
    Reset-Directory $llamaExtract
    Expand-Archive -LiteralPath $llamaZip -DestinationPath $llamaExtract -Force
    $serverFile = Get-ChildItem -LiteralPath $llamaExtract -Recurse -Filter 'llama-server.exe' -File | Select-Object -First 1
    if (-not $serverFile) {
        throw 'В архиве llama.cpp отсутствует llama-server.exe.'
    }
    Reset-Directory $llamaTarget
    Get-ChildItem -LiteralPath $serverFile.DirectoryName -File | Where-Object { $_.Extension -in '.exe', '.dll' } | Copy-Item -Destination $llamaTarget -Force
    & (Join-Path $llamaTarget 'llama-server.exe') --version
    if ($LASTEXITCODE -ne 0) {
        throw 'Скачанный llama-server не запускается.'
    }

    Write-Step 'Установка компактного Python для обновления словаря'
    $pythonZip = Join-Path $downloadRoot 'python-embed-amd64.zip'
    Download-File $pythonUrl $pythonZip 'Python 3.12.10 Embedded x64'
    Assert-Sha256 $pythonZip $pythonSha256 'Python 3.12.10 Embedded x64'
    Reset-Directory $pythonTarget
    Expand-Archive -LiteralPath $pythonZip -DestinationPath $pythonTarget -Force
    & (Join-Path $pythonTarget 'python.exe') -c 'import gzip,json,xml.etree.ElementTree'
    if ($LASTEXITCODE -ne 0) {
        throw 'Скачанный Python не прошёл проверку.'
    }

    $dictionaryMeta = Join-Path $dictionaryTarget 'meta.json'
    $dictionaryShardCount = if (Test-Path -LiteralPath $dictionaryTarget) {
        @(Get-ChildItem -LiteralPath $dictionaryTarget -Filter 'dict-*.json' -File).Count
    } else {
        0
    }
    if (-not (Test-Path -LiteralPath $dictionaryMeta) -or $dictionaryShardCount -ne 64) {
        Write-Step 'Сборка локального словаря JMdict'
        $dictionaryArchive = Join-Path $downloadRoot 'JMdict.gz'
        $dictionaryBuild = Join-Path $downloadRoot 'dictionary-new'
        Download-File 'https://www.edrdg.org/pub/Nihongo/JMdict.gz' $dictionaryArchive 'JMdict'
        if (Test-Path -LiteralPath $dictionaryBuild) {
            Remove-Item -LiteralPath $dictionaryBuild -Recurse -Force
        }
        & (Join-Path $pythonTarget 'python.exe') $dictionaryBuilder --source $dictionaryArchive --output $dictionaryBuild
        if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath (Join-Path $dictionaryBuild 'meta.json'))) {
            throw 'Не удалось собрать локальный словарь JMdict.'
        }
        if (Test-Path -LiteralPath $dictionaryTarget) {
            Remove-Item -LiteralPath $dictionaryTarget -Recurse -Force
        }
        Move-Item -LiteralPath $dictionaryBuild -Destination $dictionaryTarget
    } else {
        Write-Host 'Локальный словарь уже установлен — повторная сборка не требуется.' -ForegroundColor Green
    }

    if (-not $SkipModel) {
        Write-Step 'Установка Qwen 2.5 3B Q4_K_M (примерно 2,1 ГБ)'
        $modelReady = $false
        if (Test-Path -LiteralPath $modelPath) {
            $existingHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $modelPath).Hash.ToLowerInvariant()
            $modelReady = $existingHash -eq $modelSha256
            if (-not $modelReady) {
                $invalidPath = "$modelPath.invalid-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
                Move-Item -LiteralPath $modelPath -Destination $invalidPath
                Write-Warning "Старая модель имела неверную контрольную сумму и сохранена как $invalidPath"
            }
        }

        if (-not $modelReady) {
            $partialModel = "$modelPath.part"
            Download-File $modelUrl $partialModel 'Qwen 2.5 3B Q4_K_M'
            Assert-Sha256 $partialModel $modelSha256 'Qwen 2.5 3B Q4_K_M'
            Move-Item -LiteralPath $partialModel -Destination $modelPath -Force
        } else {
            Write-Host 'Правильная модель уже установлена — повторное скачивание не требуется.' -ForegroundColor Green
        }
    }

    $installedInfo = @(
        "llama.cpp: $($release.tag_name)",
        'Python: 3.12.10 Embedded x64',
        "Model: $modelName",
        'Dictionary: JMdict (64 local shards)',
        "Installed: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
    )
    Set-Content -LiteralPath (Join-Path $runtimeRoot 'DEPENDENCIES.txt') -Value $installedInfo -Encoding utf8

    Remove-Item -LiteralPath $downloadRoot -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "`nГотово. Теперь запустите scripts\run.cmd." -ForegroundColor Green
} catch {
    Write-Host "`nОШИБКА: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}


