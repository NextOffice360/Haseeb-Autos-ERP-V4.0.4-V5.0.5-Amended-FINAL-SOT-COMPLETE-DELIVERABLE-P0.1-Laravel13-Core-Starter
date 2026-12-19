# Optional 1-Click Helper (ONLY needed if you extract into a brand-new empty folder instead of overwriting!)
# Copies your 6 large unmodified verbatim baseline files from Downloads into their exact SOT folders.
param(
    [string]$Downloads = "$env:USERPROFILE\Downloads",
    [string]$DocsRoot  = (Join-Path $PSScriptRoot "Haseeb-Autos-ERP-v5.0-FINAL-SOT-COMPLETE")
)

$Map = @{
    "Haseeb Autos ERP - 01-Comprehensive-PRD-v3.1-SOT-PRD.md"                     = "specification\PRDs\FINAL-UPDATED-PRDs\01-Master-PRD"
    "Haseeb Autos ERP - 02-Backend-Technical-PRD-v3.1-SOT-PRD.md"                 = "specification\PRDs\FINAL-UPDATED-PRDs\02-Backend-PRD"
    "Haseeb Autos ERP - 03-Frontend-Technical-PRD-v3.1-SOT-PRD.md"                = "specification\PRDs\FINAL-UPDATED-PRDs\03-Frontend-PRD"
    "Haseeb Autos ERP - 04-Implementation-Integration-Acceptance-v3.1-SOT-PRD.md" = "specification\PRDs\FINAL-UPDATED-PRDs\04-Implementation-Specification"
    "Architecture-Amendments.md"                                                  = "specification\DOCS\01-GOVERNANCE"
    "Audit-Verification-Register.md"                                              = "specification\DOCS\09-AUDITS"
}

foreach ($File in $Map.Keys) {
    $Src = Join-Path $Downloads $File
    $DstDir = Join-Path $DocsRoot $Map[$File]
    if (Test-Path $Src) {
        New-Item -ItemType Directory -Force -Path $DstDir | Out-Null
        Copy-Item $Src -Destination $DstDir -Force
        Write-Host "Copied: $File -> $($Map[$File])" -ForegroundColor Green
    } else {
        Write-Host "Skipped (already in place or not in Downloads): $File" -ForegroundColor Yellow
    }
}
Write-Host "Done! Stage-5 (05-08), Stage-6 (09-14), DOC-GOV-015/016/017, Diagrams, SQL & Laravel P0.2 are already inside this ZIP." -ForegroundColor Cyan
