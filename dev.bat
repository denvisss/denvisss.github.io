@echo off
title denvisss site - dev mode
set "PATH=F:\GIGA\tools\node-v26.13.1-win-x64;%PATH%"
cd /d "F:\GIGA\WebSites"
echo Dev server starting at http://localhost:4321 ...
echo (Edits in src/content appear instantly. Close window to stop)
start "" http://localhost:4321
call npm run dev
pause
