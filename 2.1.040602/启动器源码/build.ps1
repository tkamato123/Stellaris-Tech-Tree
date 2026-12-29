# Build without NuGet or a network connection using Windows' .NET Framework C# compiler.
param(
    [string]$Template = (Join-Path $PSScriptRoot '..'),
    [string]$Output = (Join-Path $PSScriptRoot 'build')
)
$ErrorActionPreference = 'Stop'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$expected = @{
    'Microsoft.Web.WebView2.Core.dll' = '43319ABB99F77A74CC7E05C987E8E3DC9029BFD95BB2BBB9EEF61C4976998313'
    'Microsoft.Web.WebView2.WinForms.dll' = 'AD7FA76950F997368C17E8CC83CBAA2E75F8F9B4E66AD793CED7DB82CB66CAEC'
    'WebView2Loader.dll' = '37996D81F0F3A13E93549F74F722FCE25D70B00E93E4A470C34B75D7231BFD1D'
}
$assets = Join-Path $Template 'web\assets'
foreach ($dll in $expected.Keys) {
    $src = Join-Path $Template $dll
    $signature = Get-AuthenticodeSignature -LiteralPath $src
    if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne $expected[$dll] -or
        $signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notmatch '^CN=Microsoft Corporation,') {
        throw "WebView2 verification failed for $dll."
    }
}

$target = New-Item -ItemType Directory -Force -Path $Output
$outputExe = Join-Path $target.FullName '群星科技树.exe'
$buildArguments = @(
    '/nologo', '/target:winexe', '/platform:x64', '/optimize+', '/codepage:65001', '/utf8output',
    "/out:$outputExe", "/win32icon:$assets\app-icon.ico", "/win32manifest:$PSScriptRoot\app.manifest",
    "/resource:$PSScriptRoot\bridge.js,bridge.js",
    '/r:System.Windows.Forms.dll', '/r:System.Drawing.dll', '/r:System.Runtime.Serialization.dll',
    "/r:$Template\Microsoft.Web.WebView2.Core.dll", "/r:$Template\Microsoft.Web.WebView2.WinForms.dll",
    "$PSScriptRoot\Launcher.cs", "$PSScriptRoot\BackupStore.cs"
)
& $compiler @buildArguments
if ($LASTEXITCODE -ne 0) { throw "Compilation failed, exit code $LASTEXITCODE." }
foreach ($dll in $expected.Keys) {
    Copy-Item -LiteralPath (Join-Path $Template $dll) -Destination $target.FullName -Force
}
Get-Item -LiteralPath $outputExe | Format-Table FullName, Length, LastWriteTime

Copy-Item -LiteralPath (Join-Path $Template "web") -Destination $target.FullName -Recurse -Force
Get-ChildItem -LiteralPath $Template -File -Filter "*.txt" | Copy-Item -Destination $target.FullName -Force
