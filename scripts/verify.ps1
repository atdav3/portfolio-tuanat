$ErrorActionPreference = 'Continue'
$base = 'http://localhost:3000'
$pw = [Console]::ReadLine()
function Show($name, $value) { Write-Output ($name + ' = ' + $value) }
$up = $false
for ($i = 0; $i -lt 40; $i++) {
  try { $r = Invoke-WebRequest -Uri $base -UseBasicParsing -TimeoutSec 3; if ($r.StatusCode -eq 200) { $up = $true; break } } catch { Start-Sleep -Seconds 1 }
}
Show 'SERVER_UP' $up
$home = Invoke-WebRequest -Uri $base -UseBasicParsing
Show 'HOME_STATUS' $home.StatusCode
Show 'SKILLS_HEADING_COUNT' ([regex]::Matches($home.Content, '>Skills<')).Count
Show 'HOME_HAS_PROJECT' ($home.Content -match 'CafeManagement')
Show 'HOME_HAS_ASKME' ($home.Content -match 'Ask me')
$blog = Invoke-WebRequest -Uri ($base + '/blog') -UseBasicParsing
Show 'BLOG_STATUS' $blog.StatusCode
try {
  $r = Invoke-WebRequest -Uri ($base + '/admin') -UseBasicParsing -MaximumRedirection 0 -ErrorAction Stop
  Show 'ADMIN_NOLOGIN_STATUS' $r.StatusCode
} catch {
  $resp = $_.Exception.Response
  Show 'ADMIN_NOLOGIN_STATUS' ([int]$resp.StatusCode)
  Show 'ADMIN_NOLOGIN_LOCATION' $resp.Headers['Location']
}
try {
  Invoke-WebRequest -Uri ($base + '/api/admin/leads') -UseBasicParsing -ErrorAction Stop | Out-Null
  Show 'API_NOAUTH' 'UNEXPECTED_OK'
} catch { Show 'API_NOAUTH' ([int]$_.Exception.Response.StatusCode) }
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
try {
  Invoke-WebRequest -Uri ($base + '/api/admin/login') -Method Post -ContentType 'application/json' -Body '{"password":"sai-mat-khau-123"}' -WebSession $session -UseBasicParsing -ErrorAction Stop | Out-Null
  Show 'LOGIN_WRONG' 'UNEXPECTED_OK'
} catch { Show 'LOGIN_WRONG' ([int]$_.Exception.Response.StatusCode) }
$body = @{ password = $pw } | ConvertTo-Json
$login = Invoke-WebRequest -Uri ($base + '/api/admin/login') -Method Post -ContentType 'application/json' -Body $body -WebSession $session -UseBasicParsing
Show 'LOGIN_OK_STATUS' $login.StatusCode
$admin = Invoke-WebRequest -Uri ($base + '/admin') -WebSession $session -UseBasicParsing
Show 'ADMIN_STATUS' $admin.StatusCode
Show 'ADMIN_HAS_DASHBOARD' ($admin.Content -match 'Quản trị Portfolio')
$leadBody = @{ type = 'contact'; name = 'Verify Tester'; contact = 'verify@example.com'; message = 'Lead kiem chung tu dong' } | ConvertTo-Json
$leadRes = Invoke-WebRequest -Uri ($base + '/api/leads') -Method Post -ContentType 'application/json' -Body $leadBody -UseBasicParsing
$leadId = ($leadRes.Content | ConvertFrom-Json).id
Show 'LEAD_CREATED' $leadId
$leads = Invoke-WebRequest -Uri ($base + '/api/admin/leads') -WebSession $session -UseBasicParsing
Show 'LEAD_IN_ADMIN' ($leads.Content -match 'Verify Tester')
$delBody = @{ id = $leadId } | ConvertTo-Json
Invoke-WebRequest -Uri ($base + '/api/admin/leads') -Method Delete -ContentType 'application/json' -Body $delBody -WebSession $session -UseBasicParsing | Out-Null
$leads2 = Invoke-WebRequest -Uri ($base + '/api/admin/leads') -WebSession $session -UseBasicParsing
Show 'LEAD_DELETED' (-not ($leads2.Content -match 'Verify Tester'))
$projectsRes = Invoke-WebRequest -Uri ($base + '/api/admin/projects') -WebSession $session -UseBasicParsing
$projects = $projectsRes.Content | ConvertFrom-Json
$first = $projects[0]
$origEn = $first.description.en
$first.description.en = 'VERIFY_MARKER_DESCRIPTION_12345'
$putBody = $first | ConvertTo-Json -Depth 10
Invoke-WebRequest -Uri ($base + '/api/admin/projects') -Method Put -ContentType 'application/json' -Body $putBody -WebSession $session -UseBasicParsing | Out-Null
$home2 = Invoke-WebRequest -Uri $base -UseBasicParsing
Show 'PROJECT_EDIT_ON_HOME' ($home2.Content -match 'VERIFY_MARKER_DESCRIPTION_12345')
$first.description.en = $origEn
$putBody2 = $first | ConvertTo-Json -Depth 10
Invoke-WebRequest -Uri ($base + '/api/admin/projects') -Method Put -ContentType 'application/json' -Body $putBody2 -WebSession $session -UseBasicParsing | Out-Null
$home3 = Invoke-WebRequest -Uri $base -UseBasicParsing
Show 'PROJECT_RESTORED' (-not ($home3.Content -match 'VERIFY_MARKER_DESCRIPTION_12345'))
$errBody = @{ message = 'VerifyErrorMarker XYZ'; url = 'http://localhost:3000/verify'; userAgent = 'verify-script' } | ConvertTo-Json
$errRes = Invoke-WebRequest -Uri ($base + '/api/error-report') -Method Post -ContentType 'application/json' -Body $errBody -UseBasicParsing
$errId = ($errRes.Content | ConvertFrom-Json).id
Show 'ERROR_CREATED' $errId
$errs = Invoke-WebRequest -Uri ($base + '/api/admin/errors') -WebSession $session -UseBasicParsing
Show 'ERROR_IN_ADMIN' ($errs.Content -match 'VerifyErrorMarker XYZ')
$delErr = @{ id = $errId } | ConvertTo-Json
Invoke-WebRequest -Uri ($base + '/api/admin/errors') -Method Delete -ContentType 'application/json' -Body $delErr -WebSession $session -UseBasicParsing | Out-Null
$errs2 = Invoke-WebRequest -Uri ($base + '/api/admin/errors') -WebSession $session -UseBasicParsing
Show 'ERROR_DELETED' (-not ($errs2.Content -match 'VerifyErrorMarker XYZ'))
$blogBody = @{ title = 'Verify Test Post ABC'; publishedAt = '2026-12-03'; summary = 'Bai viet kiem chung'; content = "# Verify`n`nNoi dung kiem chung." } | ConvertTo-Json
$blogRes = Invoke-WebRequest -Uri ($base + '/api/admin/blog') -Method Post -ContentType 'application/json' -Body $blogBody -WebSession $session -UseBasicParsing
$slug = ($blogRes.Content | ConvertFrom-Json).slug
Show 'BLOG_CREATED_SLUG' $slug
Show 'BLOG_FILE_EXISTS' (Test-Path ('D:\Code\portfolio-tuanat\content\' + $slug + '.mdx'))
$delBlog = @{ slug = $slug } | ConvertTo-Json
Invoke-WebRequest -Uri ($base + '/api/admin/blog') -Method Delete -ContentType 'application/json' -Body $delBlog -WebSession $session -UseBasicParsing | Out-Null
Show 'BLOG_FILE_DELETED' (-not (Test-Path ('D:\Code\portfolio-tuanat\content\' + $slug + '.mdx')))
$logLines = Get-Content 'D:\Code\portfolio-tuanat\data\logs.jsonl'
Show 'LOG_LINES' $logLines.Count
Show 'LOG_HAS_AUTH' (($logLines -match '"type":"auth"').Count -gt 0)
Show 'LOG_HAS_CRUD' (($logLines -match '"type":"crud"').Count -gt 0)
Show 'LOG_HAS_LEAD' (($logLines -match '"type":"lead"').Count -gt 0)
$apiProjects = Invoke-WebRequest -Uri ($base + '/api/projects') -UseBasicParsing
Show 'API_PROJECTS_COUNT' (($apiProjects.Content | ConvertFrom-Json).Count)
Write-Output 'VERIFY_DONE'
