Remove-Item 'D:\Code\portfolio-tuanat\data\vi-dom.html' -ErrorAction SilentlyContinue
Remove-Item 'D:\Code\portfolio-tuanat\data\en-dom.html' -ErrorAction SilentlyContinue
Set-Location 'D:\Code\portfolio-tuanat'
$status = git status --porcelain
Write-Output ('GIT_CHANGES ' + $status.Count)
Write-Output ('GIT_BRANCH ' + (git rev-parse --abbrev-ref HEAD))
$listener = Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object -First 1
Write-Output ('PORT3000_PID ' + $listener.OwningProcess)
$db = Get-Content 'data\db.json' -Raw | ConvertFrom-Json
Write-Output ('DB_LEADS ' + $db.leads.Count)
Write-Output ('DB_PROJECTS ' + $db.projects.Count)
Write-Output ('ENV_IN_GIT ' + [bool](git status --porcelain | Select-String 'env'))
