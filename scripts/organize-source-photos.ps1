# Reorganises the prepared-photo folder in place: moves every file into a subfolder
# named after its project slug and renames it to its descriptive name, driven by
# docs/photo-map.csv.
#
# Nothing is deleted. Rejected frames and AI images are moved into clearly marked
# quarantine folders so they stay available but can never be published by accident.
#
# Run with -WhatIf first. Verify the counts, then run for real.
#
#   pwsh -File scripts/organize-source-photos.ps1 -WhatIf
#   pwsh -File scripts/organize-source-photos.ps1

param(
  [string]$Folder = "C:\Users\warda\Desktop\EasyStep\PO OBROBCE",
  [string]$Map    = "$PSScriptRoot\..\docs\photo-map.csv",
  [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$rows = Import-Csv -Path $Map

$before = (Get-ChildItem -LiteralPath $Folder -File).Count
Write-Output "files in folder before: $before"
Write-Output "rows in map:            $($rows.Count)"
Write-Output ""

$plan = foreach ($r in $rows) {
  if ($r.slug -like '_*') {
    # AI or too-low-resolution: quarantine folder, keep a readable name
    $dir  = $r.slug
    $name = $r.target
  } elseif ($r.target -like 'ODRZUC*') {
    # rejected frame from an otherwise good shoot: keep it next to its project
    $dir  = '_ODRZUCONE'
    $name = "$($r.slug)__" + ($r.target -replace '^ODRZUC-', '')
  } else {
    $dir  = $r.slug
    $name = $r.target
  }
  [PSCustomObject]@{ Source = $r.source; Dir = $dir; Name = $name }
}

$missing = @()
$moved   = 0

foreach ($p in $plan) {
  $src = Join-Path $Folder $p.Source
  if (-not (Test-Path -LiteralPath $src)) { $missing += $p.Source; continue }

  $dir = Join-Path $Folder $p.Dir
  $dst = Join-Path $dir $p.Name

  if ($WhatIf) {
    Write-Output ("{0,-58} -> {1}\{2}" -f $p.Source, $p.Dir, $p.Name)
  } else {
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    Move-Item -LiteralPath $src -Destination $dst -Force
  }
  $moved++
}

Write-Output ""
Write-Output "planned/moved: $moved"
if ($missing.Count) { Write-Output "NOT FOUND (already moved?):"; $missing | ForEach-Object { "  $_" } }

if (-not $WhatIf) {
  $after = (Get-ChildItem -LiteralPath $Folder -Recurse -File).Count
  Write-Output "files after (recursive): $after"
  if ($after -ne $before) { Write-Warning "COUNT MISMATCH - expected $before, found $after" }
  Write-Output ""
  Get-ChildItem -LiteralPath $Folder -Directory | Sort-Object Name | ForEach-Object {
    "  {0,-55} {1,2} plikow" -f $_.Name, (Get-ChildItem $_.FullName -File).Count
  }
}
