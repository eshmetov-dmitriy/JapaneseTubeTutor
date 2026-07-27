@echo off
chcp 65001 >nul
title Japanese Tube Tutor - установка зависимостей
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\Install-Dependencies.ps1"
if errorlevel 1 (
  echo.
  echo Установка завершилась с ошибкой. Сообщение находится выше.
) else (
  echo.
  echo Все зависимости установлены.
)
pause

