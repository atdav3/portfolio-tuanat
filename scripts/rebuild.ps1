$ErrorActionPreference = 'SilentlyContinue'
Start-Sleep -Seconds 3
Set-Location 'D:\Code\portfolio-tuanat'
$logFile = 'data\rebuild.log'
"=== Rebuild started $(Get-Date -Format o) ===" | Out-File -FilePath $logFile -Append -Encoding utf8
Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force }
Start-Sleep -Seconds 1
npm.cmd run build 2>&1 | Out-File -FilePath $logFile -Append -Encoding utf8
Start-Process -FilePath 'cmd.exe' -ArgumentList '/c npm.cmd run start >> data\server.log 2>&1' -WorkingDirectory 'D:\Code\portfolio-tuanat' -WindowStyle Hidden
"=== Rebuild finished $(Get-Date -Format o) ===" | Out-File -FilePath $logFile -Append -Encoding utf8
