# Both builds use the same Rust toolchain, linker and portable source paths.
function Set-AlmToolchain([string]$ToolsDirectory) {
    if ($ToolsDirectory) {
        $binRoot = (Resolve-Path -LiteralPath $ToolsDirectory).Path
        $env:RUSTUP_HOME = "$binRoot/rustup"
        $env:CARGO_HOME = "$binRoot/cargo"
        $env:PATH = "$binRoot/cargo/bin;$binRoot/mingw64/bin;$binRoot/mingw/bin;$env:PATH"
    }
    if ((rustc -vV) -notcontains 'host: x86_64-pc-windows-gnu') {
        throw 'Use the x86_64-pc-windows-gnu rustup toolchain. See README.md.'
    }
}
function Assert-BuildResult([string]$stage) {
    if ($LASTEXITCODE -ne 0) { throw "$stage failed ($LASTEXITCODE)" }
}
function Set-AlmBuildFlags {
    # Rust embeds the file paths of panics, including those of dependencies.
    # An encoded list also supports a Windows user name containing spaces.
    $flags = @()
    if ($env:CARGO_ENCODED_RUSTFLAGS) {
        $flags += $env:CARGO_ENCODED_RUSTFLAGS.Split([char]31)
    } elseif ($env:RUSTFLAGS) {
        $flags += ($env:RUSTFLAGS -split '\s+')
    }
    $repo = (Resolve-Path -LiteralPath "$PSScriptRoot/..").Path
    $cargoDir = if ($env:CARGO_HOME) { $env:CARGO_HOME } else { Join-Path $HOME '.cargo' }
    $remap = @(
        @{path=$HOME; prefix='/home/build'}
        @{path=$repo; prefix='/alm-hazer'}
        @{path=$cargoDir; prefix='/cargo'}
    )
    foreach ($item in $remap) {
        if (!(Test-Path -LiteralPath $item.path)) { continue }
        $dir = (Resolve-Path -LiteralPath $item.path).Path
        $flags += "--remap-path-prefix=$dir=$($item.prefix)"
        $flags += "--remap-path-prefix=$($dir.Replace('\','/'))=$($item.prefix)"
    }
    $env:CARGO_ENCODED_RUSTFLAGS = $flags -join [char]31
}
function Get-AlmLinker {
    $link = (Get-Command ld.lld.exe).Source
    $lld = (New-Item -ItemType Directory -Force target/lld).FullName
    foreach ($name in 'ld.exe','ld.lld.exe') {
        Copy-Item -LiteralPath $link -Destination "$lld/$name" -Force
    }
    return $lld
}
