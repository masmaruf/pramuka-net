# Membuat thumbnail kartu 640 px (JPEG, kualitas 76) untuk sampul Bacaan redaksi.
# Hasil: scripts/data/bacaan-thumbs/<nama-berkas>.jpg, dipakai scripts/import-bacaan-redaksi.mjs.
# Jalankan dari akar repo (Windows PowerShell; memakai System.Drawing):
#   powershell -File scripts/generate-bacaan-thumbs.ps1
# Di Linux/macOS, ImageMagick setara: magick public/images/bacaan/X.jpg -resize 640x -quality 76 scripts/data/bacaan-thumbs/X.jpg
Add-Type -AssemblyName System.Drawing
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$names = node (Join-Path $repo 'scripts/import-bacaan-redaksi.mjs') --list-covers | ConvertFrom-Json
$srcDir = Join-Path $repo 'public\images\bacaan'
$outDir = Join-Path $repo 'scripts\data\bacaan-thumbs'
New-Item -ItemType Directory -Force $outDir | Out-Null
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]76)
foreach ($name in $names) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $srcDir $name))
  $w = 640; $h = [int][math]::Round($img.Height * $w / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($img, 0, 0, $w, $h); $g.Dispose()
  $bmp.Save((Join-Path $outDir $name), $codec, $ep); $bmp.Dispose(); $img.Dispose()
}
"{0} thumbnail ditulis ke {1}" -f $names.Count, $outDir
