@echo off
setlocal EnableDelayedExpansion
chcp 65001 >nul 2>&1

rem ============================================================
rem  Mr.Math - one-click push to GitHub private repository
rem  Double-click to run. First run will pop a browser for login;
rem  afterwards credentials are stored in Windows Credential Manager.
rem ============================================================

set "PROJ=C:\Users\Kelly.Pan1\OneDrive - insidemedia.net\个人\Mr.Math"
set "GITEXE=C:\Users\Kelly.Pan1\AppData\Local\Programs\WorkBuddy\versions\5.13.1\resources\vendor\PortableGit\mingw64\bin\git.exe"
set "REPO_URL=https://github.com/KellyPan1988/mr-math.git"
set "BRANCH=master"

echo.
echo ============================================================
echo   Mr.Math  -^>  GitHub
echo ============================================================
echo.

cd /d "%PROJ%"
if errorlevel 1 (
  echo [ERROR] Cannot enter project folder:
  echo   %PROJ%
  goto :fail
)

if not exist "%GITEXE%" (
  where git >nul 2>&1
  if errorlevel 1 (
    echo [ERROR] Git not found. Please install Git for Windows.
    goto :fail
  ) else (
    set "GITEXE=git"
  )
)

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
    curl -sS -m 15 -o nul "https://github.com" >nul 2>&1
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
  for /f "tokens=1,2 delims=/ " %%a in ('date /t') do set "TODAY=%%a-%%b"
  for /f "tokens=1,2 delims=: " %%a in ('time /t') do set "NOW=%%a%%b"
  "%GITEXE%" commit -m "auto-sync %TODAY% %NOW%"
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
