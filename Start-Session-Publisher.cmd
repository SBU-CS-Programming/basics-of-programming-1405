@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 goto missing
where git.exe >nul 2>&1
if errorlevel 1 goto missing
node -e "if (Number(process.versions.node.split('.')[0]) < 24) process.exit(1)"
if errorlevel 1 goto missing
if exist "node_modules\typescript\package.json" if exist "node_modules\vitepress\package.json" goto run
echo Installing project dependencies...
call npm ci
if errorlevel 1 goto failed

:run
node scripts\session-publisher\server.mjs --open
if errorlevel 1 goto failed
exit /b 0

:missing
echo Install Git and Node.js 24 or later, then reopen this file.
pause
exit /b 1

:failed
echo The session publisher could not start. See the message above.
pause
exit /b 1
