$ErrorActionPreference = 'Stop'
$nodeDir = Join-Path $PSScriptRoot 'work/node-runtime/node-v26.15.0-win-x64'
$npmShimDir = Join-Path $PSScriptRoot 'work/bin'

if (-not (Test-Path (Join-Path $nodeDir 'node.exe'))) {
  throw 'Portable Node.js runtime is missing from work/node-runtime.'
}

$env:PATH = "$npmShimDir;$nodeDir;$env:PATH"
$env:APPDATA = Join-Path $PSScriptRoot 'work/appdata'
$env:LOCALAPPDATA = Join-Path $PSScriptRoot 'work/localappdata'
New-Item -ItemType Directory -Force -Path $env:APPDATA, $env:LOCALAPPDATA | Out-Null

npm.cmd run dev
