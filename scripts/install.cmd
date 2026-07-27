@echo off
chcp 65001 >nul
title Japanese Tube Tutor - install
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Install-Dependencies.ps1"
if errorlevel 1 (
  echo.
  echo Installation failed. See the message above.
) else (
  echo.
  echo Installation completed.
)
pause
