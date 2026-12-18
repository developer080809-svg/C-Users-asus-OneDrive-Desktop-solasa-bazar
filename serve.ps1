param([int]$Port=8080)
$root=(Resolve-Path $PSScriptRoot).Path
$prefix="http://localhost:$Port/"
$listener=New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
try {$listener.Start()} catch {Write-Error "Could not start server on $prefix`: $($_.Exception.Message)"; exit 1}
Write-Host "Solasa Bazar running at $prefix"
Write-Host "Press Ctrl+C to stop."
try {
  while($listener.IsListening){
    $context=$listener.GetContext()
    $requestPath=[Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
    if([string]::IsNullOrWhiteSpace($requestPath)){$requestPath='index.html'}
    $file=Join-Path $root $requestPath
    if(Test-Path $file -PathType Leaf){
      $bytes=[IO.File]::ReadAllBytes($file)
      $ext=[IO.Path]::GetExtension($file).ToLower()
      $types=@{'.html'='text/html; charset=utf-8';'.css'='text/css';'.js'='application/javascript';'.json'='application/json';'.webmanifest'='application/manifest+json';'.svg'='image/svg+xml'}
      $context.Response.ContentType=if($types.ContainsKey($ext)){$types[$ext]}else{'application/octet-stream'}
      $context.Response.StatusCode=200;$context.Response.OutputStream.Write($bytes,0,$bytes.Length)
    }else{$context.Response.StatusCode=404}
    $context.Response.Close()
  }
} finally {$listener.Stop();$listener.Close()}
