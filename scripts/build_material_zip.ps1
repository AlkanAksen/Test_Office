$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'output\submission'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$zip = Join-Path $out 'CO8_G15_Material_DRAFT.zip'
$files = @('index.html', 'style.css', 'i18n.js', 'game.js', 'quiz.js', 'README.md', 'assets')
Push-Location $root
try {
  Compress-Archive -Path $files -DestinationPath $zip -Force
} finally {
  Pop-Location
}
Write-Output $zip
