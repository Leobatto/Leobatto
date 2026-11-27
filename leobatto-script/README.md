# Leobatto Windows Tool

PowerShell automation tool for preparing, maintaining and diagnosing Windows PCs.

## Source

- Main script: [LeobattoTool.ps1](./LeobattoTool.ps1)
- Version in this source: **0.10.0**
- Compatibility requirement: **Windows PowerShell 5.1 or later**
- Source was recovered from the published Leobatto Windows Tool page at `win.leobatto.com`.

## Profiles

- `Leobatto` — branded Leobatto setup (default)
- `Default` — default profile
- `Diagnostico` — diagnostic mode
- `Mantenimiento` — maintenance mode

## Usage

Open Windows PowerShell as Administrator, then run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\LeobattoTool.ps1 -Profile Leobatto
```

Optional parameters:

- `-NonInteractive`
- `-SkipOffice`
- `-UseGui $true`
- `-Profile Leobatto|Default|Diagnostico|Mantenimiento`

## Important

This tool can install applications, change Windows settings and registry policies, run DISM/SFC, and install Windows updates. Review the script and confirm the intended profile before running it on a production or client computer. Keep a backup and a restore point where possible.

This commit adds the source to GitHub; it does not change the live download or deployment at `win.leobatto.com`.
