@echo off
title denvisss site - preview
set "PATH=F:\GIGA\tools\node-v26.13.1-win-x64;%PATH%"
cd /d "F:\GIGA\WebSites"
echo Starting site at http://localhost:4321 ...
echo (Close this window to stop the site)
start "" http://localhost:4321
call npm run preview
pause
