$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$frames = Join-Path $root 'tmp\demo-en'
$outDir = Join-Path $root 'output\video'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$ffmpeg = 'C:\Users\swind\AppData\Local\Programs\HyperFrames\resources\app.asar.unpacked\vendor\ffmpeg\win32-x64\ffmpeg.exe'
Add-Type -AssemblyName System.Speech
$speaker = New-Object System.Speech.Synthesis.SpeechSynthesizer
$speaker.Rate = 0
$speaker.Volume = 100
$scenes = @(
  @{ image='01-start'; line='Welcome to Test Booth. This is a solo learning game about T M M I level three and the T A M A R assessment method. Start Game opens the booth directly. The pilot option adds a before and after test.' },
  @{ image='02-pretest'; line='In pilot mode, the learner starts with eight pre-test questions linked to four learning outcomes. Answers are kept hidden until the simulation ends.' },
  @{ image='03-booth'; line='At the inspection booth, each employee makes a process claim. The player must open the documents and compare the claim with the actual records.' },
  @{ image='04-documents'; line='The first case concerns training effectiveness. Attendance alone does not show whether the technique is used successfully on the job.' },
  @{ image='05-scanner'; line='The scanner retrieves additional evidence at a cost. The new record reveals that the training technique was not applied in practice.' },
  @{ image='06-feedback'; line='The return decision is followed by an explanation and the T M M I process reference. Feedback is given immediately after every decision.' },
  @{ image='07-day2'; line='On the second day, the learner checks non functional testing. Measurable exit criteria must be compared with real load test execution results.' },
  @{ image='08-day3'; line='On the third day, the assessment case shows a partially achieved goal. The rating cannot be replaced with a simple average of stronger areas.' },
  @{ image='09-posttest'; line='After the three days in pilot mode, the same eight questions form the post test. This gives the learner a comparable before and after measure.' },
  @{ image='10-results'; line='The results show both scores and an answer key. This is a preview assembled from real game screens. The team must verify the learning content and record the final narrated demo.' }
)
$clipPaths = @()
for ($i = 0; $i -lt $scenes.Count; $i++) {
  $num = '{0:D2}' -f ($i + 1)
  $scene = $scenes[$i]
  $wav = Join-Path $frames "voice-$num.wav"
  $clip = Join-Path $frames "clip-$num.mp4"
  $speaker.SetOutputToWaveFile($wav)
  $speaker.Speak($scene.line)
  $speaker.SetOutputToNull()
  & $ffmpeg -y -loglevel error -loop 1 -framerate 10 -i (Join-Path $frames ($scene.image + '.png')) -i $wav -vf 'scale=1280:720,format=yuv420p' -c:v libx264 -preset veryfast -tune stillimage -c:a aac -b:a 128k -shortest $clip
  if ($LASTEXITCODE -ne 0) { throw "Failed to encode $clip" }
  $clipPaths += $clip
}
$speaker.Dispose()
$list = Join-Path $frames 'clips.txt'
$clipPaths | ForEach-Object { "file '$($_.Replace('\','/'))'" } | Set-Content -LiteralPath $list -Encoding utf8
$video = Join-Path $outDir 'CO8_G15_Demo_PREVIEW.mp4'
& $ffmpeg -y -loglevel error -f concat -safe 0 -i $list -c copy -movflags +faststart $video
if ($LASTEXITCODE -ne 0) { throw 'Failed to concatenate preview' }
Write-Output $video
