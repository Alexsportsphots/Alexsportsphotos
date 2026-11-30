@echo off
setlocal
set "PROJECT_DIRECTORY=%~dp0"
set "NODE_EXECUTABLE="
for /f "delims=" %%N in ('where node.exe 2^>nul') do if not defined NODE_EXECUTABLE set "NODE_EXECUTABLE=%%N"
if not defined NODE_EXECUTABLE (
  for /d %%D in ("%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime.*") do (
    if exist "%%D\dependencies\node\bin\node.exe" set "NODE_EXECUTABLE=%%D\dependencies\node\bin\node.exe"
  )
)
if not defined NODE_EXECUTABLE (
  rem Fallback for this Codex runtime when WindowsApps cannot be enumerated.
  if exist "%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe" set "NODE_EXECUTABLE=%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe"
)
if not defined NODE_EXECUTABLE (
  echo Bitte Node.js 20.9 oder neuer installieren.
  exit /b 1
)
if not exist "%PROJECT_DIRECTORY%node_modules\next\dist\bin\next" (
  echo Bitte zuerst pnpm install ausfuehren.
  exit /b 1
)
for %%N in ("%NODE_EXECUTABLE%") do set "PATH=%%~dpN;%PATH%"
pushd "%PROJECT_DIRECTORY%"
"%NODE_EXECUTABLE%" "%PROJECT_DIRECTORY%node_modules\next\dist\bin\next" dev %*
set "DEV_EXIT_CODE=%ERRORLEVEL%"
popd
exit /b %DEV_EXIT_CODE%
