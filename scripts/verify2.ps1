$ErrorActionPreference = 'Continue'
$base = 'http://localhost:3000'
$pw = [Console]::ReadLine()
function Show($name, $value) { Write-Output ($name + ' = ' + $value) }
$homePage = Invoke-WebRequest -Uri $base -UseBasicParsing
Show 'HOME_STATUS' $homePage.StatusCode
Show 'SKILLS_HEADING_COUNT' ([regex]::Matches($homePage.Content, '>Skills<')).Count
Show 'HOME_HAS_PROJECT' ($homePage.Content -match 'CafeManagement')
Show 'HOME_HAS_ASKME' ($homePage.Content -match 'Ask me')
Show 'HOME_EN_DEFAULT' ($homePage.Content -match 'View my work')
try {
  $r = Invoke-WebRequest -Uri ($base + '/admin') -UseBasicParsing -MaximumRedirection 0 -ErrorAction Stop
  Show 'ADMIN_NOLOGIN_STATUS' $r.StatusCode
  Show 'ADMIN_NOLOGIN_LOCATION' $r.Headers['Location']
} catch {
  $resp = $_.Exception.Response
  Show 'ADMIN_NOLOGIN_STATUS' ([int]$resp.StatusCode)
  Show 'ADMIN_NOLOGIN_LOCATION' $resp.Headers['Location']
}
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$body = @{ password = $pw } | ConvertTo-Json
Invoke-WebRequest -Uri ($base + '/api/admin/login') -Method Post -ContentType 'application/json' -Body $body -WebSession $session -UseBasicParsing | Out-Null
$admin = Invoke-WebRequest -Uri ($base + '/admin') -WebSession $session -UseBasicParsing
Show 'ADMIN_STATUS2' $admin.StatusCode
Show 'ADMIN_HAS_LEADS_STAT' ($admin.Content -match 'Leads')
Show 'ADMIN_HAS_PROJECTS_STAT' ($admin.Content -match 'Projects')
$names = Select-String -Path 'D:\Code\portfolio-tuanat\src\data\resume.tsx' -Pattern 'name: "' | ForEach-Object { $_.Line.Trim() }
Show 'SKILL_ENTRIES' $names.Count
$dupes = $names | Group-Object | Where-Object { $_.Count -gt 1 }
Show 'SKILL_DUPES' $dupes.Count
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
Show 'CHROME_EXISTS' (Test-Path $chrome)
if (Test-Path $chrome) {
  $p1 = Start-Process -FilePath $chrome -ArgumentList '--headless=new', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=8000', '--dump-dom', 'http://localhost:3000/?lang=vi' -RedirectStandardOutput 'D:\Code\portfolio-tuanat\data\vi-dom.html' -NoNewWindow -Wait -PassThru
  $p2 = Start-Process -FilePath $chrome -ArgumentList '--headless=new', '--disable-gpu', '--no-sandbox', '--virtual-time-budget=8000', '--dump-dom', 'http://localhost:3000/' -RedirectStandardOutput 'D:\Code\portfolio-tuanat\data\en-dom.html' -NoNewWindow -Wait -PassThru
  Show 'VI_DOM_BYTES' (Get-Item 'D:\Code\portfolio-tuanat\data\vi-dom.html').Length
  Show 'EN_DOM_BYTES' (Get-Item 'D:\Code\portfolio-tuanat\data\en-dom.html').Length
}
Write-Output 'VERIFY2_DONE'
