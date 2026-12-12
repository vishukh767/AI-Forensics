@echo off
title IDFF Terminal Launcher
echo ========================================================
echo   IDFF Core - Sovereign Digital Forensics Framework
echo ========================================================
echo Launching interactive terminal windows for IDFF Core...

start "IDFF - 1. Backend API (Port 8080)" powershell -NoExit -Command "$host.UI.RawUI.WindowTitle='IDFF - 1. Backend API (Port 8080)'; Set-Location 'C:\Users\Vishwash\idff-core'; Write-Host '==================================================' -ForegroundColor Cyan; Write-Host '  IDFF Sovereign Forensics - FastAPI Engine (8080) ' -ForegroundColor Cyan; Write-Host '==================================================' -ForegroundColor Cyan; python -m uvicorn services.api.main:app --host 127.0.0.1 --port 8080 --reload"

start "IDFF - 2. Web Console (Port 3000)" powershell -NoExit -Command "$host.UI.RawUI.WindowTitle='IDFF - 2. Web Console (Port 3000)'; Set-Location 'C:\Users\Vishwash\idff-core\web-console'; Write-Host '==================================================' -ForegroundColor Green; Write-Host '  IDFF Sovereign Forensics - Web Console (3000)   ' -ForegroundColor Green; Write-Host '==================================================' -ForegroundColor Green; npm run dev"

start "IDFF - 3. Forensic Shell" powershell -NoExit -Command "$host.UI.RawUI.WindowTitle='IDFF - 3. Forensic Shell'; Set-Location 'C:\Users\Vishwash\idff-core'; Write-Host '==================================================' -ForegroundColor Yellow; Write-Host '  IDFF Sovereign Forensics - Interactive Shell    ' -ForegroundColor Yellow; Write-Host '==================================================' -ForegroundColor Yellow; Write-Host 'Ready for forensic queries and case ingestion.' -ForegroundColor White"

echo All 3 IDFF terminals launched.
