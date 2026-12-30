$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$destination = Join-Path $root 'releases'
New-Item -ItemType Directory -Path $destination -Force | Out-Null
$files = @('package.json', 'server.js', 'lib', 'public', 'test', 'docs', 'scripts', 'README.md', 'AGENTS.md')
$paths = $files | ForEach-Object { Join-Path $root $_ }
$archive = Join-Path $destination 'followup-desk-v1.0.0.zip'
Compress-Archive -LiteralPath $paths -DestinationPath $archive -Force
Write-Output "Release created: $archive"
