@echo off
rem Register the ani2mpv:// URL scheme for the current user (no admin needed).
rem Keep this folder where it is: the registry points at ani2mpv-handler.ps1 here.
setlocal

set "HANDLER=%~dp0ani2mpv-handler.ps1"
set "KEY=HKCU\Software\Classes\ani2mpv"

if not exist "%HANDLER%" (
    echo Cannot find "%HANDLER%"
    goto :fail
)

reg add "%KEY%" /ve /d "URL:ani2mpv Protocol" /f >nul || goto :fail
reg add "%KEY%" /v "URL Protocol" /d "" /f >nul || goto :fail
reg add "%KEY%\shell\open\command" /ve /d "powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File \"%HANDLER%\" \"%%1\"" /f >nul || goto :fail

echo ani2mpv:// handler installed:
echo   %HANDLER%
echo.
echo If mpv is not in PATH, set its path in config.ini.
pause
exit /b 0

:fail
echo Installation failed.
pause
exit /b 1
