@echo off
setlocal
cd /d "%~dp0"
title Aswinsudhan K - Portfolio (Local Server)

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js was not found in PATH. Please install Node.js 18+ from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies for the first run...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b 1
  )
)

echo Starting local portfolio server and opening browser...
call npm.cmd run dev -- --open
if errorlevel 1 (
  echo.
  echo [ERROR] Dev server exited with an error.
  pause
  exit /b 1
)
