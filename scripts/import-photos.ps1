# Copies prepared photo masters into src/assets/projects/<slug>/ under their new names,
# driven by docs/photo-map.csv. Non-destructive: the source folder is never modified.
#
# Rows are skipped when:
#   - the slug starts with "_"        (quarantine: AI-generated, too low resolution)
#   - the target starts with "ODRZUC" (rejected frame: person, clutter, thumb in shot)
#
# Usage:  pwsh -File scripts/import-photos.ps1 [-Source "<path>"] [-WhatIf]

param(
  [string]$Source = "C:\Users\warda\Desktop\EasyStep\PO OBROBCE",
  [string]$Map    = "$PSScriptRoot\..\docs\photo-map.csv",
  [string]$Dest   = "$PSScriptRoot\..\src\assets\projects",
  [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$rows = Import-Csv -Path $Map

$copied = 0; $skipped = 0; $missing = @(); $oversize = @()

foreach ($r in $rows) {
  if ($r.slug -like '_*' -or $r.target -like 'ODRZUC*') { $skipped++; continue }

  $src = Join-Path $Source $r.source
  if (-not (Test-Path -LiteralPath $src)) { $missing += $r.source; continue }

  $dir = Join-Path $Dest $r.slug
  $dst = Join-Path $dir $r.target

  if ($WhatIf) {
    Write-Output "WOULD COPY  $($r.source)  ->  $($r.slug)/$($r.target)"
  } else {
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    Copy-Item -LiteralPath $src -Destination $dst -Force
  }

  $kb = [math]::Round((Get-Item -LiteralPath $src).Length / 1KB)
  if ($kb -gt 1024) { $oversize += "$($r.slug)/$($r.target)  ${kb}KB" }
  $copied++
}

Write-Output ""
Write-Output "copied:   $copied"
Write-Output "skipped:  $skipped  (AI / low-res / rejected frames)"
if ($missing.Count)  { Write-Output "MISSING SOURCE FILES:"; $missing | ForEach-Object { "  $_" } }
if ($oversize.Count) { Write-Output "OVER 1 MB (investigate before committing):"; $oversize | ForEach-Object { "  $_" } }

if (-not $WhatIf) {
  Write-Output ""
  Write-Output "projects created:"
  Get-ChildItem -Path $Dest -Directory -ErrorAction SilentlyContinue |
    ForEach-Object {
      $n = (Get-ChildItem $_.FullName -File).Count
      $mb = [math]::Round(((Get-ChildItem $_.FullName -File | Measure-Object Length -Sum).Sum / 1MB), 1)
      "  {0,-52} {1,2} zdjec  {2} MB" -f $_.Name, $n, $mb
    }
}
