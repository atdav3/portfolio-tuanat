$ErrorActionPreference = 'SilentlyContinue'
Stop-Process -Id 36480 -Force
Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force }
Start-Sleep -Seconds 1
$still = Get-NetTCPConnection -LocalPort 3000 -State Listen
if ($still) { 'PORT3000_STILL_BUSY' } else { 'PORT3000_FREE' }
