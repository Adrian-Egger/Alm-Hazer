param([string]$ToolsDirectory)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/build-env.ps1"
Set-AlmToolchain $ToolsDirectory
$originalFlags = $env:CARGO_ENCODED_RUSTFLAGS
function Test-GameLaunch([string]$mode) {
    $log = Join-Path $env:LOCALAPPDATA 'AlmHazer/Diagnostics/verify.txt'
    $p = Start-Process -FilePath "$dest/AlmHazer.exe" -WorkingDirectory $dest -WindowStyle Hidden -ArgumentList $mode -PassThru
    if (!$p.WaitForExit(115000)) { $p.Kill(); throw "Timeout $mode" }
    if ($p.ExitCode -ne 0) { throw "Game crashed on $mode ($($p.ExitCode))" }
    $line = Get-Content -LiteralPath $log -Raw -Encoding UTF8
    if (!$line.StartsWith("OK ")) { throw "Verification failed $line" }
    Write-Output $line
}
Push-Location $PSScriptRoot
try {
    Set-AlmBuildFlags
    if ((rustup target list --installed) -notcontains 'wasm32-unknown-unknown') {
        rustup target add wasm32-unknown-unknown
        Assert-BuildResult 'Rust Wasm target'
    }
    if (!(Test-Path '../quellcode/node_modules/esbuild/package.json')) {
        Push-Location ../quellcode
        try { npm.cmd ci; Assert-BuildResult npm } finally { Pop-Location }
    }
    Push-Location ../quellcode
    try { node offline.mjs; Assert-BuildResult 'Offline garage' } finally { Pop-Location }
    $lld = Get-AlmLinker
    cargo test -p hazer-sim --locked
    Assert-BuildResult 'Physics tests'
    cargo build --release --locked -p hazer-sim --target wasm32-unknown-unknown
    Assert-BuildResult 'Simulation'
    node bundle.mjs --test
    Assert-BuildResult 'Integration tests'
    node bundle.mjs
    Assert-BuildResult 'Graphics'
    cargo rustc --release --locked -p alm-hazer -- -C "link-arg=-B$lld/" -C link-arg=-fuse-ld=lld
    Assert-BuildResult 'Windows executable'
    $dest = (New-Item -Force -ItemType Directory dist/Alm-Hazer).FullName
    $dll = Get-ChildItem -Path target/release/build -Recurse -Filter WebView2Loader.dll |
        Where-Object { $_.Directory.Name -eq 'x64' -and (Get-FileHash -LiteralPath $_.FullName).Hash -eq '86545B66CDB0603BC26B626FB9AD610CB6E71F28D468F5EA66DF23B03DDA96D5' } |
        Select-Object -First 1
    if (!$dll) { throw 'Expected Microsoft WebView2Loader x64 1.0.3800.47' }
    Copy-Item -LiteralPath $dll.FullName -Destination "$dest/WebView2Loader.dll" -Force
    Copy-Item -LiteralPath target/release/alm-hazer.exe -Destination "$dest/AlmHazer.exe" -Force
    Copy-Item -LiteralPath SPIELEN.txt -Destination $dest -Force
    node notices.mjs
    Assert-BuildResult Notices
    cargo test -p alm-hazer --release --locked
    Assert-BuildResult 'Save tests'
    Test-GameLaunch '--verify'
    Test-GameLaunch '--verify-save'
    Compress-Archive -LiteralPath $dest -DestinationPath "dist/Alm-Hazer-Rust-Windows.zip" -Force -CompressionLevel Optimal
    Write-Output "$dest/AlmHazer.exe"
} finally {
    $env:CARGO_ENCODED_RUSTFLAGS = $originalFlags
    Pop-Location
}
