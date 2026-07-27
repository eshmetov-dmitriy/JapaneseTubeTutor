$ErrorActionPreference = 'Stop'

$packageRoot = Split-Path -Parent $PSScriptRoot
$dictionaryPath = Join-Path $packageRoot 'extension\dictionary'
$builderPath = Join-Path $PSScriptRoot 'build_jmdict.py'
$pythonPath = Join-Path $packageRoot 'runtime\python\python.exe'
$runtimePath = Join-Path $packageRoot 'runtime\dictionary-update'
$archivePath = Join-Path $runtimePath 'JMdict.gz'
$newDictionaryPath = Join-Path $runtimePath 'dictionary-new'
$backupDictionaryPath = Join-Path $runtimePath 'dictionary-backup'

function Show-Message([string] $message, [string] $icon = 'Information') {
    Add-Type -AssemblyName PresentationFramework
    [System.Windows.MessageBox]::Show($message, 'Japanese Tube Tutor', 'OK', $icon) | Out-Null
}

try {
    if (-not (Test-Path -LiteralPath $pythonPath)) {
        throw "Не найден служебный Python для обновления словаря.`nТекущий словарь продолжает работать."
    }
    New-Item -ItemType Directory -Path $runtimePath -Force | Out-Null
    & curl.exe -L --fail --retry 2 -o $archivePath 'https://www.edrdg.org/pub/Nihongo/JMdict.gz'
    if ($LASTEXITCODE -ne 0) {
        throw 'Не удалось скачать обновление JMdict.'
    }
    & $pythonPath $builderPath --source $archivePath --output $newDictionaryPath
    if ($LASTEXITCODE -ne 0) {
        throw 'Не удалось собрать локальный словарь.'
    }
    if (-not (Test-Path -LiteralPath (Join-Path $newDictionaryPath 'meta.json'))) {
        throw 'Проверка обновлённого словаря не пройдена.'
    }

    if (Test-Path -LiteralPath $backupDictionaryPath) {
        Remove-Item -LiteralPath $backupDictionaryPath -Recurse -Force
    }
    if (Test-Path -LiteralPath $dictionaryPath) {
        Move-Item -LiteralPath $dictionaryPath -Destination $backupDictionaryPath
        try {
            Move-Item -LiteralPath $newDictionaryPath -Destination $dictionaryPath
        } catch {
            Move-Item -LiteralPath $backupDictionaryPath -Destination $dictionaryPath
            throw
        }
        Remove-Item -LiteralPath $backupDictionaryPath -Recurse -Force
    } else {
        Move-Item -LiteralPath $newDictionaryPath -Destination $dictionaryPath
    }
    Remove-Item -LiteralPath $archivePath -Force
    Show-Message 'Словарь JMdict успешно обновлён. Перезагрузите расширение на странице расширений браузера.'
} catch {
    Show-Message $_.Exception.Message 'Error'
    exit 1
}
