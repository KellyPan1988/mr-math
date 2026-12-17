@echo off
chcp 65001 >nul 2>&1
setlocal EnableDelayedExpansion

rem ============================================================
rem  Mr.Math - one-click push to GitHub private repository
rem  Double-click to run. First run opens a browser for login.
rem ============================================================

rem Use the folder where this .bat lives (avoids encoding issues)
cd /d "%~dp0"

set "GITEXE=C:\Users\Kelly.Pan1\AppData\Local\Programs\WorkBuddy\versions\5.13.1\resources\vendor\PortableGit\mingw64\bin\git.exe"
set "REPO_URL=https://github.com/KellyPan1988/mr-math.git"
set "BRANCH=master"

echo.
echo ============================================================
echo   Mr.Math  --^>  GitHub
echo ============================================================
echo.

if not exist "%GITEXE%" set "GITEXE=git"

rem --- make sure remote is set ---
"%GITEXE%" remote get-url origin >nul 2>&1
if errorlevel 1 (
  "%GITEXE%" remote add origin "%REPO_URL%"
  echo [INFO] Remote added: %REPO_URL%
)

rem --- network pre-check with retries ---
echo [1/3] Checking GitHub connection...
set "NETOK="
for /L %%i in (1,1,3) do (
  if not defined NETOK (
    curl -sS -m 15 -o NUL "https://github.com" >nul 2>&1
    if not errorlevel 1 set "NETOK=1"
  )
)
if not defined NETOK (
  echo [WARN] github.com did not respond. Will try pushing anyway...
) else (
  echo [OK] GitHub reachable.
)

rem --- commit local changes ---
echo [2/3] Committing local changes...
"%GITEXE%" add -A
"%GITEXE%" diff --cached --quiet
if not errorlevel 1 (
  echo [INFO] No changes to commit.
) else (
  "%GITEXE%" commit -m "auto-sync %DATE% %TIME%"
  if errorlevel 1 (
    echo [ERROR] Commit failed.
    goto :fail
  )
)

rem --- push with retries ---
echo [3/3] Pushing to GitHub (private repo)...
echo        First run: a browser window may open for GitHub login.
set "PUSHOK="
for /L %%i in (1,1,3) do (
  if not defined PUSHOK (
    echo   attempt %%i of 3...
    "%GITEXE%" push -u origin %BRANCH%
    if not errorlevel 1 set "PUSHOK=1"
  )
)

if defined PUSHOK (
  echo.
  echo [DONE] Push succeeded.
  echo   Repo: %REPO_URL%
) else (
  echo.
  echo [ERROR] Push failed after 3 attempts.
  echo   Possible causes:
  echo     - Repo not created yet on GitHub
  echo     - Network blocked to github.com
  echo     - Login / credentials issue
  echo.
  echo   Tip: open https://github.com/new and create a PRIVATE
  echo        repository named "mr-math" first, then run this again.
  goto :fail
)

echo.
pause
exit /b 0

:fail
echo.
echo Press any key to close...
pause
exit /b 1
