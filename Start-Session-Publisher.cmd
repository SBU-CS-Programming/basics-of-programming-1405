@echo off
setlocal
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 24 or later, then reopen this file.
  pause
  exit /b 1
)
node "%~dp0Start-Session-Publisher.mjs" %*
if errorlevel 1 (
  pause
  exit /b 1
)
