    @echo off
setlocal

:: Set your file paths
set SCRIPT_PATH=D:\Automation project Report\Choco\yourscript.js
set REPORT_PATH=D:\Automation project Report\Choco\summary.html

echo Running K6 Load Test...
k6 run "%SCRIPT_PATH%"
    
if exist "%REPORT_PATH%" (
    echo Opening HTML report...
    start "" "%REPORT_PATH%"
) else (
    echo Report not found: %REPORT_PATH%
)

endlocal
pause
