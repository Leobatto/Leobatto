# Leobatto Windows Tool

PowerShell automation tool for preparing, maintaining and diagnosing Windows PCs.

## Source

- Main script: [LeobattoTool.ps1](./LeobattoTool.ps1)
- Version in this source: **0.13.0** (see [CHANGELOG.md](./CHANGELOG.md))
- Compatibility requirement: **Windows PowerShell 5.1 or later**
- Source was recovered from the published Leobatto Windows Tool page at `win.leobatto.com`.

## Profiles

- `Leobatto` — branded Leobatto setup (default)
- `Default` — default profile
- `Diagnostico` — diagnostic mode
- `Mantenimiento` — maintenance mode

## Probar esta versión (rama leobatto-tool-v0.13)

Abrir **Windows PowerShell como Administrador** y ejecutar:

```powershell
irm https://raw.githubusercontent.com/Leobatto/Leobatto/leobatto-tool-v0.13/leobatto-script/LeobattoTool.ps1 | iex
```

Con parámetros (por ejemplo, sin el ajuste de Modo juego):

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/Leobatto/Leobatto/leobatto-tool-v0.13/leobatto-script/LeobattoTool.ps1))) -ExcludeTweak GameMode
```

`win.leobatto.com` sigue entregando la versión publicada hasta que se actualice.

## Usage

Open Windows PowerShell as Administrator, then run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& ([scriptblock]::Create((Get-Content .\LeobattoTool.ps1 -Raw -Encoding UTF8))) -Profile Leobatto
```

The file is UTF-8 without BOM, which is what `irm https://win.leobatto.com | iex` expects. Windows PowerShell 5.1 reads a BOM-less file run directly (`.\LeobattoTool.ps1`) as ANSI and breaks accented text, so load it with `-Encoding UTF8` as shown.

Optional parameters:

- `-NonInteractive`
- `-SkipOffice`
- `-UseGui $true`
- `-Profile Leobatto|Default|Diagnostico|Mantenimiento`
- `-Repair <ids>` / `-ListRepairs`

## Important

This tool can install applications, change Windows settings and registry policies, run DISM/SFC, and install Windows updates. Review the script and confirm the intended profile before running it on a production or client computer. Keep a backup and a restore point where possible.

This repository copy does not change the live download at `win.leobatto.com`.

## Windows tweaks

The **Ajustes** tab applies WinUtil's tweak definitions (MIT, CT Tech Group LLC) with Leobatto's defaults. Untick anything that does not fit a given computer.

```powershell
# console / unattended
irm https://win.leobatto.com | iex                                   # asks once, recommended set
& ([scriptblock]::Create((irm https://win.leobatto.com))) -NonInteractive -ExcludeTweak GameMode,WindowsAI
& ([scriptblock]::Create((irm https://win.leobatto.com))) -SkipTweaks
& ([scriptblock]::Create((irm https://win.leobatto.com))) -UndoTweaks   # restore the last batch
```

## Reparaciones (equivalentes a FixWin 11)

La pestaña **Reparaciones** trae las soluciones de FixWin 11 reescritas para la herramienta, agrupadas en Explorador, Red, Sistema, Herramientas y Adicionales. Ninguna viene marcada. La pestaña **Solucionadores** abre los solucionadores de Windows.

```powershell
& ([scriptblock]::Create((irm https://win.leobatto.com))) -ListRepairs                      # ver el catálogo
& ([scriptblock]::Create((irm https://win.leobatto.com))) -NonInteractive -Repair Winsock,DnsFlush,TcpIp
```
