$ErrorActionPreference = 'Stop'
$base = 'http://localhost:3000/api'

$send = Invoke-RestMethod -Uri "$base/auth/otp/send" -Method Post -ContentType 'application/json' -Body (@{ phone = '+91 98765 43210' } | ConvertTo-Json)
Write-Output "send    -> ok=$($send.ok) devCode=$($send.devCode)"

$verify = Invoke-RestMethod -Uri "$base/auth/otp/verify" -Method Post -ContentType 'application/json' -Body (@{ code = '482600'; role = 'owner'; phone = '+91 98765 43210' } | ConvertTo-Json)
Write-Output "verify  -> user=$($verify.user.name) role=$($verify.user.role) hasToken=$([bool]$verify.token)"

$h = @{ Authorization = "Bearer $($verify.token)" }

$me = Invoke-RestMethod -Uri "$base/auth/me" -Headers $h
Write-Output "me      -> $($me.name) ($($me.role))"

$spot = Invoke-RestMethod -Uri "$base/owner/spots/s1/active" -Method Patch -Headers $h -ContentType 'application/json' -Body (@{ active = $false } | ConvertTo-Json)
Write-Output "toggle  -> spot s1 active=$($spot.active)"

$note = Invoke-RestMethod -Uri "$base/notifications/n1/read" -Method Post -Headers $h
Write-Output "read    -> note n1 read=$($note.read)"

try {
  Invoke-RestMethod -Uri "$base/owner/spots/s1/active" -Method Patch -ContentType 'application/json' -Body (@{ active = $true } | ConvertTo-Json) | Out-Null
  Write-Output "authz   -> FAIL (unauthenticated request was allowed)"
} catch {
  Write-Output "authz   -> OK (unauthenticated toggle rejected: $($_.Exception.Response.StatusCode.value__))"
}
