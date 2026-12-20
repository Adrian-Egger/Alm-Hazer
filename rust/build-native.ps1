param([string]$ToolsDirectory)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot/build-env.ps1"
Set-AlmToolchain $ToolsDirectory
$originalFlags = $env:CARGO_ENCODED_RUSTFLAGS
Push-Location $PSScriptRoot
try {
    Set-AlmBuildFlags
    $lld = Get-AlmLinker
    if (!(Test-Path '../quellcode/node_modules/@expo-google-fonts/barlow-condensed/LICENSE_FONT')) {
        Push-Location ../quellcode
        try { npm.cmd ci; Assert-BuildResult npm } finally { Pop-Location }
    }
    node native/tools/catalog.mjs --check
    Assert-BuildResult 'Bike catalog'
    cargo test -p hazer-sim --locked
    Assert-BuildResult 'Physics tests'
    cargo test --release -p alm-hazer-native --locked -- --nocapture
    Assert-BuildResult 'Replay and controls'
    $tree = cargo tree -p alm-hazer-native --target x86_64-pc-windows-gnu --edges normal --locked
    Assert-BuildResult 'Native runtime dependencies'
    if ($tree -match '(?i)webview2|wasm-bindgen|web-sys|js-sys|\bwry\b') {
        throw 'Unexpected web dependency'
    }
    cargo rustc --release --locked -p alm-hazer-native -- -C "link-arg=-B$lld/" -C link-arg=-fuse-ld=lld
    Assert-BuildResult 'Windows executable'
    $dest = (New-Item -Force -ItemType Directory dist/Alm-Hazer-Phase-1).FullName
    Copy-Item -LiteralPath 'target/release/alm-hazer-native.exe' -Destination "$dest/AlmHazer-Phase1.exe" -Force
    Copy-Item -LiteralPath 'native/SPIELEN.txt' -Destination $dest -Force
    node notices.mjs --native
    Assert-BuildResult Notices
    $extras = Get-ChildItem -LiteralPath $dest -Force | Where-Object { $_.Name -notin 'AlmHazer-Phase1.exe','SPIELEN.txt','NOTICES.txt' }
    if ($extras) { throw 'Unexpected file in native distribution' }
    $shots = (New-Item -Force -ItemType Directory "build/verify-wgpu/$([Guid]::NewGuid().ToString('N'))").FullName
    $test = Start-Process -FilePath "$dest/AlmHazer-Phase1.exe" -WorkingDirectory $dest -WindowStyle Hidden -ArgumentList @('--verify',('"' + $shots + '"')) -PassThru
    if (!$test.WaitForExit(90000)) { $test.Kill(); throw 'GPU test timeout' }
    if ($test.ExitCode -ne 0) { throw "GPU test failed ($($test.ExitCode)) at $shots" }
    $report = Get-Content -LiteralPath "$shots/report.json" -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($report.bikes -ne 16 -or $report.drives.Count -ne 18 -or !$report.pause -or $report.wheelie_metres -le 0) {
        throw 'Incomplete GPU check'
    }
    Write-Output "$($report.backend) / $($report.gpu) / first frame $($report.first_frame_ms) ms / P95 $($report.p95_ms) ms"
    Write-Output "Diagnostics $shots"
    Compress-Archive -LiteralPath $dest -DestinationPath "dist/Alm-Hazer-Phase-1-Windows.zip" -Force -CompressionLevel Optimal
    Write-Output "$dest/AlmHazer-Phase1.exe"
} finally {
    $env:CARGO_ENCODED_RUSTFLAGS = $originalFlags
    Pop-Location
}
