@echo off
rem Remove the ani2mpv:// URL scheme registered by install.bat.
reg delete "HKCU\Software\Classes\ani2mpv" /f >nul 2>&1
echo ani2mpv:// handler removed.
pause
