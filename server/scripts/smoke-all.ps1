$ErrorActionPreference = 'Stop'
$base = 'http://localhost:3000/api'
$pass = 0
$fail = 0

function Check($method, $path, $headers, $body) {
  $uri = "$base$path"
  try {
    $params = @{ Uri = $uri; Method = $method }
    if ($headers) { $params.Headers = $headers }
    if ($body) { $params.ContentType = 'application/json'; $params.Body = ($body | ConvertTo-Json) }
    $res = Invoke-WebRequest @params -UseBasicParsing
    Write-Host ("  PASS  {0,-6} {1,-34} -> {2}" -f $method, $path, $res.StatusCode)
    $script:pass++
    return ($res.Content | ConvertFrom-Json)
  } catch {
    $code = $_.Exception.Response.StatusCode.value__
    Write-Host ("  FAIL  {0,-6} {1,-34} -> {2}" -f $method, $path, $code)
    $script:fail++
    return $null
  }
}

Write-Output '== Health / DB =='
$h = Check 'GET' '/health' $null $null
Write-Output ("        db: {0}" -f $h.db)

Write-Output ''
Write-Output '== Public reads (PostgreSQL-backed) =='
$spots = Check 'GET' '/spots' $null $null
Check 'GET' '/spots?q=plaza' $null $null | Out-Null
$spotId = $spots[0].id
Check 'GET' "/spots/$spotId" $null $null | Out-Null
Check 'GET' "/spots/$spotId/reviews" $null $null | Out-Null
Check 'GET' "/spots/$spotId/charger" $null $null | Out-Null
Check 'GET' '/bookings' $null $null | Out-Null
Check 'GET' '/bookings?status=active' $null $null | Out-Null
Check 'GET' '/bookings/active' $null $null | Out-Null
Check 'GET' '/chat/messages' $null $null | Out-Null
$notes = Check 'GET' '/notifications' $null $null
Check 'GET' '/owner/spots' $null $null | Out-Null
$reqs = Check 'GET' '/owner/requests' $null $null
Check 'GET' '/owner/earnings/weekly' $null $null | Out-Null

Write-Output ''
Write-Output '== Auth (OTP -> JWT -> session) =='
Check 'POST' '/auth/otp/send' $null @{ phone = '+91 98765 43210' } | Out-Null
$verify = Check 'POST' '/auth/otp/verify' $null @{ code = '482600'; role = 'owner'; phone = '+91 98765 43210' }
$auth = @{ Authorization = "Bearer $($verify.token)" }
Check 'GET' '/auth/me' $auth $null | Out-Null

Write-Output ''
Write-Output '== Authenticated writes =='
Check 'GET' '/users/profile' $auth $null | Out-Null
Check 'PATCH' '/users/profile' $auth @{ name = 'Priya Sharma' } | Out-Null
Check 'POST' '/bookings' $auth @{ spotName = 'Smoke Spot'; amount = 100; durationHrs = 2 } | Out-Null
Check 'POST' '/payments' $auth @{ bookingId = 'b1'; amount = 100; method = 'upi' } | Out-Null
Check 'POST' '/chat/messages' $auth @{ text = 'smoke test' } | Out-Null
if ($notes) { Check 'POST' "/notifications/$($notes[0].id)/read" $auth $null | Out-Null }
Check 'PATCH' "/owner/spots/$spotId/active" $auth @{ active = $true } | Out-Null
if ($reqs -and $reqs.Count -gt 0) { Check 'POST' "/owner/requests/$($reqs[0].id)/accept" $auth $null | Out-Null }
if ($reqs -and $reqs.Count -gt 1) { Check 'POST' "/owner/requests/$($reqs[1].id)/decline" $auth $null | Out-Null }

Write-Output ''
Write-Output '== Auth enforcement (expect 401) =='
try {
  Invoke-WebRequest -Uri "$base/owner/spots/$spotId/active" -Method Patch -ContentType 'application/json' -Body (@{ active = $false } | ConvertTo-Json) -UseBasicParsing | Out-Null
  Write-Output '  FAIL  unauthenticated PATCH was allowed'; $fail++
} catch {
  $code = $_.Exception.Response.StatusCode.value__
  if ($code -eq 401) { Write-Output '  PASS  unauthenticated PATCH rejected -> 401'; $pass++ }
  else { Write-Output "  FAIL  expected 401, got $code"; $fail++ }
}

Write-Output ''
Write-Output '== Validation (expect 400) =='
try {
  Invoke-WebRequest -Uri "$base/auth/otp/send" -Method Post -ContentType 'application/json' -Body (@{ phone = '' } | ConvertTo-Json) -UseBasicParsing | Out-Null
  Write-Output '  FAIL  empty phone accepted'; $fail++
} catch {
  $code = $_.Exception.Response.StatusCode.value__
  if ($code -eq 400) { Write-Output '  PASS  invalid OTP send rejected -> 400'; $pass++ }
  else { Write-Output "  FAIL  expected 400, got $code"; $fail++ }
}

Check 'POST' '/auth/logout' $auth $null | Out-Null

Write-Output ''
Write-Output ("RESULT: {0} passed, {1} failed" -f $pass, $fail)
