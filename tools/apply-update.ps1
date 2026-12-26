# Выполняется отдельным процессом ПОСЛЕ выхода приложения:
# ждёт освобождения exe, ставит обновление в ту же папку (/D=), проверяет результат,
# пишет статус и перезапускает приложение.
param(
  [Parameter(Mandatory = $true)][string]$Installer,
  [Parameter(Mandatory = $true)][string]$AppExe,
  [Parameter(Mandatory = $true)][int]$AppPid,
  [Parameter(Mandatory = $true)][string]$StatusFile,
  [Parameter(Mandatory = $true)][string]$LogFile
)

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Write-Log([string]$msg) {
  try {
    $line = (Get-Date).ToString('o') + ' ' + $msg
    [System.IO.File]::AppendAllText($LogFile, $line + "`r`n", $utf8)
  } catch {}
}
function Write-Status([string]$stage, [string]$message, [string]$version = '') {
  $obj = [ordered]@{
    stage   = $stage
    message = $message
    version = $version
    at      = (Get-Date).ToString('o')
  }
  try {
    [System.IO.File]::WriteAllText($StatusFile, ($obj | ConvertTo-Json -Compress), $utf8)
  } catch {}
  Write-Log ("[$stage] $message")
}

try {
  Write-Status 'waiting_exit' 'Ожидание завершения приложения…'

  # 1) Ждём, пока(old) процесс реально освободит свой exe
  for ($i = 0; $i -lt 60; $i++) {
    if (-not (Get-Process -Id $AppPid -ErrorAction SilentlyContinue)) { break }
    Start-Sleep -Milliseconds 500
  }
  Start-Sleep -Milliseconds 800

  # 2) Устанавливаем ровно в папку текущей установки (/D=), иначе NSIS поставит
  #    вторую копию в папку по умолчанию и автозапуск откроет старую версию.
  $dir = Split-Path -Parent $AppExe
  $beforeVer = (Get-Item -LiteralPath $AppExe -ErrorAction SilentlyContinue).VersionInfo.ProductVersion
  $argsLine = '/S /D="' + $dir + '"'
  $elevate = $dir -match 'Program Files'

  Write-Status 'installing' 'Установка новой версии…' $beforeVer
  if ($elevate) {
    $proc = Start-Process -FilePath $Installer -ArgumentList $argsLine -Verb RunAs -PassThru -Wait
  } else {
    $proc = Start-Process -FilePath $Installer -ArgumentList $argsLine -PassThru -Wait
  }
  $code = $proc.ExitCode
  if ($code -ne 0) { throw "Установщик завершился с кодом $code" }

  try { Remove-Item -LiteralPath $Installer -Force -ErrorAction SilentlyContinue } catch {}

  $afterVer = (Get-Item -LiteralPath $AppExe -ErrorAction SilentlyContinue).VersionInfo.ProductVersion
  Write-Status 'restarting' 'Установка завершена. Запускаем приложение…' $afterVer
  Start-Sleep -Milliseconds 700
  Start-Process -FilePath $AppExe
  Write-Status 'done' ("Обновление установлено" + $(if ($afterVer) { ": версия $afterVer" } else { '' })) $afterVer
} catch {
  $msg = $_.Exception.Message
  Write-Status 'failed' ("Не удалось установить обновление: $msg")
  try { Remove-Item -LiteralPath $Installer -Force -ErrorAction SilentlyContinue } catch {}
  try { Start-Sleep -Milliseconds 700; Start-Process -FilePath $AppExe } catch {}
}
