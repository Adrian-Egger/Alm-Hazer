# Interactive smoke test for the native executable. Targets only the newly
# launched window. Keep this window in focus until the test closes it.
param(
    [ValidateSet('vulkan','dx12')][string]$Backend = 'vulkan',
    [string]$File = "$PSScriptRoot/../../dist/Alm-Hazer-Phase-1/AlmHazer-Phase1.exe"
)
$ErrorActionPreference = 'Stop'
if (!('AlmBenchTest' -as [type])) {
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class AlmBenchTest{
 [StructLayout(LayoutKind.Sequential)]
 public struct Rect {public int Left,Top,Right,Bottom;}
 [DllImport("user32.dll")]public static extern bool PostMessageW(IntPtr hwnd,uint msg,long key,long data);
 [DllImport("user32.dll")]public static extern uint MapVirtualKeyW(uint key,uint mode);
 [DllImport("user32.dll")]public static extern bool ShowWindowAsync(IntPtr hwnd,int cmd);
 [DllImport("user32.dll")]public static extern bool GetWindowRect(IntPtr hwnd,out Rect r);
 [DllImport("user32.dll")]public static extern bool GetClientRect(IntPtr hwnd,out Rect r);
 [DllImport("user32.dll")]public static extern bool GetClipCursor(out Rect r);
 [DllImport("user32.dll")]public static extern bool SetForegroundWindow(IntPtr hwnd);
 [DllImport("user32.dll")]public static extern bool SetWindowPos(IntPtr hwnd,IntPtr insert,int x,int y,int width,int height,int flags);
 public static string Clip(){
   Rect r;GetClipCursor(out r);return (r.Right-r.Left)+"x"+(r.Bottom-r.Top);
 }
 public static string Size(IntPtr h){
   Rect r;GetClientRect(h,out r);return (r.Right-r.Left)+"x"+(r.Bottom-r.Top);
 }
 public static void Key(IntPtr hwnd,uint vk,bool down,bool alt){
    uint code=MapVirtualKeyW(vk,0);
    long lparam=1L+((long)code<<16)+((vk>=33 && vk<=40)?(1L<<24):0L)+(alt?(1L<<29):0L)+(!down?(3L<<30):0L);
    if(!PostMessageW(hwnd,(uint)((down?256:257)+(alt?4:0)),vk,lparam))throw new Exception("Test window not responding");
 }
}
'@
}
$dir=(New-Item -ItemType Directory -Force -Path "$PSScriptRoot/../../build/window-$Backend/$([Guid]::NewGuid().ToString('N'))").FullName
$app=Get-Item -LiteralPath $File
$api=$env:ALM_GPU
$clip=[AlmBenchTest]::Clip()
try {
    $env:ALM_GPU=$Backend
    $proc=Start-Process -FilePath $app.FullName -WindowStyle Hidden -WorkingDirectory $app.DirectoryName -PassThru -RedirectStandardOutput "$dir/out.txt" -RedirectStandardError "$dir/err.txt" -ArgumentList @('--trace-window',('"'+$dir+'"'))
} finally {
    $env:ALM_GPU=$api
}
function Read-BenchRow {
    $line=Get-Content -LiteralPath "$dir/window.jsonl" -Tail 1 -ErrorAction SilentlyContinue
    if($line -and $line.EndsWith('}')){return $line | ConvertFrom-Json}
}
function Wait-BenchState([string]$phase, [scriptblock]$condition, [int]$timeout=2500) {
    $timer=[Diagnostics.Stopwatch]::StartNew()
    do {
        if ($proc.HasExited){throw "Unexpected exit $($proc.ExitCode)"}
        Start-Sleep -Milliseconds 25
        $row=Read-BenchRow
        if($row -and (& $condition $row)){
            $size=[AlmBenchTest]::Size($target)
            Write-Host "$phase $size $($row.mode) $($row.bike) ticks=$($row.ticks) clip=$([AlmBenchTest]::Clip())"
            return
        }
    } while($timer.ElapsedMilliseconds -lt $timeout)
    throw "$phase failed. Keep the test window in focus. Last event $($row | ConvertTo-Json -Compress)"
}
function Invoke-BenchKey([int]$code,[bool]$alt=$false){
    [AlmBenchTest]::Key($target,$code,$true,$alt)
    [AlmBenchTest]::Key($target,$code,$false,$alt)
}
try {
    Write-Output "Window trace $dir"
    $timer=[Diagnostics.Stopwatch]::StartNew()
    do {
        Start-Sleep -Milliseconds 40
        $proc.Refresh()
        if($proc.HasExited){throw 'Window launch failed'}
        $target=$proc.MainWindowHandle
    } while((!$target -or !((Read-BenchRow).frames)) -and $timer.Elapsed.TotalSeconds -lt 12)
    if(!$target){throw 'No visible test window'}
    [void][AlmBenchTest]::SetForegroundWindow($target)
    Wait-BenchState Ready {param($r) $r.focused -and $r.frames -and $r.mode -eq 'Ready' -and $r.backend -eq $Backend} 5000
    Invoke-BenchKey 34
    Wait-BenchState Next {param($r) $r.bike -eq 'rr50'}
    Invoke-BenchKey 33
    Wait-BenchState Previous {param($r) $r.bike -eq 'rrworks'}
    Invoke-BenchKey 122
    Wait-BenchState F11 {param($r) $r.full}
    [AlmBenchTest]::Key($target,18,$true,$true)
    Invoke-BenchKey 13 $true
    [AlmBenchTest]::Key($target,18,$false,$true)
    Wait-BenchState Alt+Enter {param($r) !$r.full}
    [AlmBenchTest]::Key($target,87,$true,$false)
    Wait-BenchState Gas {param($r) $r.ticks -gt 0 -and $r.kmh -gt 0 -and $r.grabbed -and $r.gas -gt 0}
    Invoke-BenchKey 27
    Wait-BenchState Escape {param($r) !$r.grabbed -and !$r.lock -and [AlmBenchTest]::Clip() -eq $clip}
    Invoke-BenchKey 76
    Wait-BenchState L {param($r) $r.grabbed -and $r.lock}
    [void][AlmBenchTest]::ShowWindowAsync($target,6)
    Wait-BenchState Minimize {param($r) !$r.focused -and $r.minimized -and !$r.grabbed -and $r.mode -eq 'Paused' -and $r.gas -eq 0}
    $ticks=(Read-BenchRow).ticks
    [AlmBenchTest]::Key($target,87,$false,$false)
    Start-Sleep -Milliseconds 300
    [void][AlmBenchTest]::ShowWindowAsync($target,9)
    Start-Sleep -Milliseconds 100
    [void][AlmBenchTest]::SetForegroundWindow($target)
    Wait-BenchState Restore {param($r) $r.focused -and !$r.minimized -and $r.ticks -eq $ticks -and $r.mode -eq 'Paused' -and !$r.grabbed}
    Invoke-BenchKey 13
    Wait-BenchState Resume {param($r) $r.ticks -gt $ticks -and $r.mode -eq 'Running' -and $r.grabbed -and $r.gas -eq 0}
    Invoke-BenchKey 80
    Wait-BenchState Pause {param($r) $r.mode -eq 'Paused' -and !$r.grabbed}
    $oldWidth=(Read-BenchRow).width
    [void][AlmBenchTest]::SetWindowPos($target,[IntPtr]::Zero,90,90,1024,640,20)
    Wait-BenchState Resize {param($r) $r.width -ne $oldWidth -and $r.width -gt 0}
    Invoke-BenchKey 82
    Wait-BenchState Reset {param($r) $r.mode -eq 'Ready' -and !$r.ticks}
    Invoke-BenchKey 115 $true
    if(!$proc.WaitForExit(3000)){throw 'Alt F4 timeout'}
    if($proc.ExitCode -ne 0 -or $clip -ne [AlmBenchTest]::Clip()){throw 'Window did not close cleanly'}
    Write-Output "Alt+F4 OK. $Backend passed."
} finally {
    if(!$proc.HasExited) {
        [void]$proc.CloseMainWindow()
        if(!$proc.WaitForExit(3000)){$proc.Kill()}
    }
    Get-Content "$dir/err.txt" -Tail 7
    if(Test-Path "$dir/Fehler.txt"){Get-Content "$dir/Fehler.txt" -Tail 3}
    $proc.Dispose()
}
