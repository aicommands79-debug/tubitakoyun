$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$speaker=[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime]::new()
$speaker.Voice=[Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object Language -eq 'tr-TR' | Select-Object -First 1
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {$_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'} | Select-Object -First 1
$async=$asTask.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$dir=Join-Path $env:TEMP 'FetihVoices'
New-Item -ItemType Directory -Force $dir | Out-Null
$roles=Get-Content -Encoding UTF8 "$PSScriptRoot\satir.json" -Raw | ConvertFrom-Json
foreach ($line in $roles){
 $path=Join-Path $dir ($line.id+'.wav')
 if((Test-Path $path) -and (Get-Content "$path.txt" -Raw -Encoding UTF8 -ErrorAction SilentlyContinue) -eq $line.text){continue}
 $task=$async.Invoke($null,@($speaker.SynthesizeTextToStreamAsync($line.text)))
 $stream=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($task.GetAwaiter().GetResult())
 $file=[System.IO.File]::Create($path)
 $stream.CopyTo($file)
 $file.Dispose()
 $stream.Dispose()
 Set-Content -LiteralPath "$path.txt" -Value $line.text -NoNewline -Encoding UTF8
}
$speaker.Dispose()

