#Requires -Version 7.2
param(
  [string]$Sdk = $env:ANDROID_HOME,
  [string]$Output = (Join-Path $PSScriptRoot '../out'),
  [string]$SigningDirectory = (Join-Path $PSScriptRoot '../../.android-signing'),
  [switch]$NewKey
)
$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
if (!$Sdk) { throw '请用 -Sdk 指定 Android SDK 路径。' }
$Sdk = (Resolve-Path -LiteralPath $Sdk).Path
$tools = Join-Path $Sdk 'build-tools/35.0.0'
if (!(Test-Path -LiteralPath $tools)) { $tools = Join-Path $Sdk 'android-15' }
$platform = Join-Path $Sdk 'platforms/android-35/android.jar'
if (!(Test-Path -LiteralPath $platform)) { $platform = Join-Path $Sdk 'android-35/android.jar' }
$platform = (Resolve-Path -LiteralPath $platform).Path
function Invoke-BuildTool([string]$Tool,[string[]]$Options) {
    & $Tool @Options
    if ($LASTEXITCODE -ne 0) {throw "$Tool 执行失败 ($LASTEXITCODE)"}
}
$null = New-Item -ItemType Directory -Force -Path $Output
$Output = (Resolve-Path -LiteralPath $Output).Path
$tmp = Join-Path $Output ('compile-' + [Guid]::NewGuid().ToString('N'))
$classes = Join-Path $tmp 'classes'
$dex = Join-Path $tmp 'dex'
$null = New-Item -ItemType Directory -Force -Path $classes,$dex
$web = Join-Path $project 'web'
$names = @('index.html','app.js','icons.js','layout.js','export-png.js','save-reader.js','requirements.js','requirements.css','styles.css','successors.js','successors.css','mobile.css','touch.js','android.js','data/conditions.js','data/tech-data.js','assets/app-icon.png','assets/orbit.png','assets/deep-space.png')
$db = (Get-Content -Raw -LiteralPath (Join-Path $web 'data/tech-data.js') -Encoding utf8) -replace '^[^=]*=','' -replace ';\s*$','' | ConvertFrom-Json
if ($db.nodes.Count -ne 683 -or $db.version -ne '4.6.2') { throw '科技数据不匹配' }
$icons = @($db.nodes.icon | Sort-Object -Unique)
foreach ($icon in $icons) { if ($icon -notmatch '^assets/(?:symbols/|wiki-icons/)?[0-9a-zA-Z_-]+\.(svg|png)$') {throw "资源路径异常 $icon"} }
# Android AssetManager uses exact forward-slash paths. Never use OS paths as ZIP entry names.
$assetFiles = [Collections.Generic.Dictionary[string,string]]::new([StringComparer]::Ordinal)
foreach ($name in ($names + $icons)) {
    $file = (Resolve-Path -LiteralPath (Join-Path $web $name)).Path
    $assetFiles.Add(('assets/' + $name.Replace('\','/')), $file)
}
function Test-ApkAssets([string]$Path) {
    $archive=[IO.Compression.ZipFile]::OpenRead($Path)
    try {
        $seen=[Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
        foreach($entry in $archive.Entries) {
            $key=$entry.FullName
            if ($key.Contains('\') -or !$seen.Add($key)) {throw "APK 路径错误或重复 $key"}
            if ($key.StartsWith('assets/') -and !$assetFiles.ContainsKey($key)) {throw "未核准的资源 $key"}
        }
        foreach($key in $assetFiles.Keys) {
            $entry=$archive.GetEntry($key)
            if (!$entry -or !$entry.Length) {throw "APK 缺少资源 $key"}
            $data=$entry.Open()
            try { $hash=[Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($data)) }
            finally { $data.Dispose() }
            if ($hash -ne (Get-FileHash -LiteralPath $assetFiles[$key] -Algorithm SHA256).Hash) {
                throw "APK 资源内容不一致 $key"
            }
        }
        Write-Host "已按安卓路径逐个核对 $($assetFiles.Count) 项运行资源。"
    } finally {$archive.Dispose()}
}
$aapt = Join-Path $tools 'aapt2.exe'
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'res') -Destination $tmp -Recurse
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'AndroidManifest.xml') -Destination $tmp
Invoke-BuildTool $aapt @('compile','--dir',"$tmp\res",'-o',"$tmp\res.zip")
Invoke-BuildTool $aapt @('link','-I',$platform,'--manifest',"$tmp\AndroidManifest.xml",'-o',"$tmp\raw.apk","$tmp\res.zip")
$javaSources = @(Get-ChildItem -LiteralPath "$PSScriptRoot/src" -Recurse -File -Filter '*.java' | ForEach-Object {$_.FullName})
Invoke-BuildTool 'javac' (@('-encoding','UTF-8','-source','8','-target','8','-bootclasspath',"$platform;$tools/core-lambda-stubs.jar",'-d',$classes)+$javaSources)
Invoke-BuildTool 'jar' @('cf',"$tmp\code.jar",'-C',$classes,'.')
Invoke-BuildTool 'java' @('-cp',"$tools/lib/d8.jar",'com.android.tools.r8.D8','--release','--min-api','26','--lib',$platform,'--output',$dex,"$tmp\code.jar")
$z=[IO.Compression.ZipFile]::Open("$tmp\raw.apk",'Update')
try {
    $null=[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,"$dex\classes.dex",'classes.dex')
    foreach ($key in $assetFiles.Keys) {
        $compression=if ($key.EndsWith('.png')) {[IO.Compression.CompressionLevel]::NoCompression} else {[IO.Compression.CompressionLevel]::Optimal}
        $null=[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,$assetFiles[$key],$key,$compression)
    }
} finally { $z.Dispose() }
Invoke-BuildTool "$tools/zipalign.exe" @('-p','4',"$tmp\raw.apk","$tmp\aligned.apk")
$key=Join-Path $SigningDirectory 'xingtu-release.p12'
$passFile=Join-Path $SigningDirectory 'xingtu-release.dpapi'
if ($NewKey) {
    if ((Test-Path -LiteralPath $key) -or (Test-Path -LiteralPath $passFile)) {throw '该路径已有签名材料，禁止覆盖。'}
    $null=New-Item -ItemType Directory -Path $SigningDirectory -Force
    $secret=[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(36)) | ConvertTo-SecureString -AsPlainText -Force
    $secret | ConvertFrom-SecureString | Set-Content -Encoding ascii -LiteralPath $passFile
}
$secret=Get-Content -Raw -LiteralPath $passFile | ForEach-Object {ConvertTo-SecureString $_.Trim()}
$pass=[Net.NetworkCredential]::new('local',$secret).Password
$apk=Join-Path $Output '群星科技树-2.1.040602-安卓版.apk'
try {
    $env:ATLAS_LOCAL_STORE_PASS=$pass
    if ($NewKey) {
        Invoke-BuildTool 'keytool' @('-genkeypair','-keystore',$key,'-storetype','PKCS12','-alias','xingtu','-storepass:env','ATLAS_LOCAL_STORE_PASS','-keyalg','RSA','-keysize','3072','-validity','12000','-dname','CN=Xingtu Offline Atlas')
    }
    Invoke-BuildTool 'java' @('-jar',"$tools/lib/apksigner.jar",'sign','--ks',$key,'--ks-key-alias','xingtu','--ks-pass','env:ATLAS_LOCAL_STORE_PASS','--v4-signing-enabled','false','--out',$apk,"$tmp\aligned.apk")
} finally {
    $env:ATLAS_LOCAL_STORE_PASS=$null
    $pass=$null
}
Invoke-BuildTool 'java' @('-jar',"$tools/lib/apksigner.jar",'verify','--verbose','--print-certs',$apk)
Invoke-BuildTool "$tools/zipalign.exe" @('-c','-p','4',$apk)
Test-ApkAssets $apk
Get-Item -LiteralPath $apk | Select-Object FullName,Length

