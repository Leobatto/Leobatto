# Cambios

## 0.13.0 — 18/12/2026

### Reparaciones puntuales (las mismas soluciones que FixWin 11)

- Nueva pestaña **Reparaciones**, con las soluciones de [FixWin 11](https://www.thewindowsclub.com/fixwin-windows-pc-repair-software) (The Windows Club) reescritas para la herramienta. Ninguna viene marcada: se eligen según el problema de cada equipo. Al tocar una reparación aparece qué hace.
  - **Explorador de archivos:** ícono de la Papelera (faltante o en gris), ícono de la Papelera que no se actualiza, Papelera dañada, Explorador que no arranca (shell de Winlogon), miniaturas, Opciones de carpeta, opción de archivos ocultos, "Clase no registrada", errores de WerMgr/WerFault y lectora de CD/DVD que no aparece.
  - **Red e Internet:** caché DNS, TCP/IP, Winsock, firewall, restablecimiento de adaptadores de red (Wi-Fi que falla tras actualizar) y cliente Telnet.
  - **Sistema y Windows Update:** componentes e historial de Windows Update (une las tres de FixWin), DISM RestoreHealth forzado, Configuración que no abre, menú Inicio y búsqueda, caché de la Store (0x8024001e), volver a registrar todas las apps, caché de miniaturas, activación de Windows, tiempo restante de batería, Windows Sandbox, WSL y sincronización de OneDrive.
  - **Herramientas del sistema:** Administrador de tareas, CMD y Regedit bloqueados; consolas MMC, gpedit y Administrador de dispositivos; Búsqueda de Windows; Restaurar sistema; Microsoft Defender bloqueado por directiva; Centro de seguridad; app Seguridad de Windows.
  - **Adicionales:** Hibernar, acoplar ventanas / Aero Peek / Aero Shake, listas de accesos directos, notificaciones, caché de íconos, Windows Script Host, repositorio WMI, directivas de grupo locales (no se ejecuta en equipos de dominio), contador de uso de datos y Bloc de notas clásico.
- Nueva pestaña **Solucionadores**: botones que abren al instante los solucionadores de Windows (audio, red, impresora, Windows Update, Store, Bluetooth, etc.).
- Los valores de directivas que se quitan quedan en el log con su valor anterior: si aparecen sin motivo, pueden ser señal de malware.
- Lo que se renombra (SoftwareDistribution, catroot2, GroupPolicy, sru) queda como `*.bak-fecha` y la clase de CD/DVD se respalda en `C:\Soft\Backup` antes de tocarla.
- Las reparaciones corren después de los ajustes de Windows, así una reparación gana sobre un ajuste opuesto (por ejemplo, Hibernar).
- Las que necesitan reinicio activan la recomendación de reiniciar al final.
- Reporte HTML: sección "Reparaciones aplicadas".
- Consola: una pregunta (por defecto No) y una lista numerada para elegir. Parámetros nuevos: `-Repair` (acepta el final del id, por ejemplo `-Repair Winsock,DnsFlush`) y `-ListRepairs` (muestra el catálogo y sale).
- No se incluyeron, a propósito: las de Internet Explorer, Grupo Hogar, Reproductor de Windows Media, Notas rápidas clásicas, Office tras actualizar y el error 0x8004230c (no aplican a Windows 10/11 actuales); volver a registrar todas las DLL del sistema (lento y riesgoso); entradas duplicadas de OneDrive (no hay arreglo genérico seguro); e información avanzada del sistema (ya está en el reporte).
- `/beta` apunta a la rama `leobatto-tool-v0.13`.

## 0.12.0 — 27/11/2026

### Ajustes de Windows (debloat) al estilo WinUtil

- Nueva pestaña **Ajustes** en la interfaz, con tres listas: Esenciales, Avanzados (precaución) y Preferencias. Vienen marcados los ajustes recomendados por Leobatto y se puede destildar cualquiera en cada equipo. Botones **Recomendados** y **Ninguno**.
- Las definiciones (registro, servicios y scripts) salen del `config/tweaks.json` de [WinUtil](https://github.com/ChrisTitusTech/winutil), licencia MIT, Copyright (c) 2022 CT Tech Group LLC. Las etiquetas están en español y los valores por defecto son de Leobatto.
- Marcados por defecto:
  - **Esenciales:** punto de restauración, archivos temporales, historial de actividad, apps sugeridas (ConsumerFeatures), optimización de distribución, liberador de espacio, finalizar tarea con clic derecho, detección automática de carpetas, ubicación, resultados de la Store en la búsqueda, apps complementarias de dispositivos, servicios en Manual, telemetría, widgets y WPBT.
  - **Avanzados:** almacenamiento reservado, efectos visuales en mejor rendimiento y Windows AI (Copilot, Recall).
  - **Preferencias:** tema oscuro, rutas largas, Num Lock, modo juego desactivado, Bing fuera de Inicio, recomendaciones de Inicio ocultas, página Inicio de Configuración oculta, botones de búsqueda y de Vista de tareas ocultos, atajo de Teclas especiales desactivado.
- Desmarcados pero disponibles: BitLocker, hibernación, menú Inicio anterior y el resto de los avanzados de WinUtil, salvo *Quitar Edge* (Edge está entre los programas por defecto) y *Menú contextual anterior*.
- Cada ajuste guarda el valor que tenía antes en `C:\Soft\Deshacer\ajustes-*.json`. `-UndoTweaks` restaura la última tanda. No se pueden revertir las apps quitadas ni la limpieza de disco.
- Diferencias con WinUtil: el Explorador se reinicia una sola vez al final; el liberador de espacio corre con `/sagerun` (sin la ventana que deja `/VERYLOWDISK`); el valor `Flags` de Teclas especiales se escribe como texto (REG_SZ), que es su tipo real.
- Modo consola: una pregunta para aplicar los recomendados y la opción de revisarlos uno por uno. Parámetros nuevos: `-SkipTweaks`, `-IncludeTweak` y `-ExcludeTweak` (aceptan el final del id, por ejemplo `-ExcludeTweak Telemetry,GameMode`).
- El perfil **Default** sólo marca punto de restauración y temporales. El perfil **Diagnóstico** no muestra la pestaña.
- Las preguntas sueltas de Num Lock e hibernación pasan a ser ajustes de la lista.

### Programas por defecto

AnyDesk, K-Lite Codec Pack, Microsoft Edge, Google Chrome, Google Drive, Adobe Acrobat Reader, RustDesk, CrystalDiskInfo y 7-Zip. Se agregaron Edge y RustDesk.

## 0.11.0 — 27/11/2026

Corrige los problemas de los logs de noviembre (Acer RICARDO, HP Spectre, Lenovo 83LK y BGH con Windows 10 LTSC).

### Errores corregidos

- **Políticas de Chrome y Edge que nunca se aplicaban.** `Set-RegistryValue` ejecutaba `New-Item -Force` sobre la clave aunque ya existiera. Eso la vuelve a crear vacía, así que cada valor borraba al anterior: Chrome se quedaba sin página de inicio y la verificación fallaba siempre. Ahora la clave sólo se crea si no existe. Mismo arreglo en `Add-ForceInstalledExtension` (antes borraba otras extensiones forzadas), `Set-LeobattoOemInformation` (borraba Model y SupportHours del fabricante) y `Set-LeobattoDesktopIcons`.
- **AnyDesk desaparecía del reporte.** `Write-Log` rechazaba las líneas vacías de `winget source update`. Ahora las ignora, y cualquier programa que falle de forma inesperada igual queda en la tabla con estado ERROR.
- **Chrome no se instalaba (HP).** WinGet devolvía `0x8A150011` (hash distinto al manifiesto) y reintentar no sirve. Ahora se pasa directo al MSI empresarial oficial de Google. El orden de intentos queda: WinGet → instalador oficial → Chocolatey.
- **Instalador oficial de AnyDesk.** La ruta `C:\Program Files (x86)\AnyDesk` iba sin comillas. Además se renombró la variable `$args`, que es automática en PowerShell.
- **Falso "Punto de restauración creado".** Windows ignora un segundo punto dentro de las 24 h. Ahora se levanta ese límite durante la corrida y se verifica que el punto exista.
- **WinGet en Windows 10 LTSC/IoT.** Se instalan antes VCLibs, UI.Xaml 2.8 y Windows App Runtime 1.8. Se quitó la reparación por PSGallery, que fallaba por el límite de la API de GitHub.
- **Descargas lentas y corridas colgadas.** La barra de progreso de `Invoke-WebRequest` en PowerShell 5.1 hace las descargas mucho más lentas. Todas las descargas pasan por `Save-WebFile`, sin barra y con tiempo máximo. Instaladores, WinGet, Chocolatey, DISM y SFC corren con tiempo máximo (`Invoke-ProcessWithTimeout`).

### Estados del reporte

- Cuatro estados: **OK**, **AVISO**, **ERROR** y **OMITIDO**.
- Una etapa con un programa sin instalar queda en AVISO con el nombre del programa (antes decía OK).
- Lo que el técnico no eligió queda OMITIDO (antes decía OK).
- Office sin licencia queda en AVISO y en "Pendiente para el cliente" (antes era ERROR).

### Tiempo

- DISM usa `CheckHealth` (segundos) y sólo corre `RestoreHealth` si la imagen tiene daños. Antes `ScanHealth` tardaba hasta 40 min y no reparaba nada. SFC sigue corriendo cuando se elige.
- Windows Update deja afuera las actualizaciones opcionales y las vistas previas.

### Reporte HTML

- Se restauró el encabezado del HTML (doctype, estilos y logo), que faltaba en la copia recuperada de la página.
- Estado general, cantidad por estado, duración y lista "Pendiente para el cliente".
- Fecha en formato `dd/MM/yyyy HH:mm`.
- Salud de la batería: capacidad de diseño, carga completa, porcentaje y ciclos.
- Discos con desgaste, temperatura y horas de uso. Los pendrives aparecen aparte.
- Memoria soldada (LPDDR) indicada como "Soldada, no ampliable". Ya no muestra máximos imposibles.
- Megabytes liberados por la limpieza, resultado de DISM/SFC y fecha del punto de restauración.
