# PowerShell script to copy generated preview images from the Gemini artifact directory to the project's public assets.
$artifactDir = "C:\Users\gwbis\.gemini\antigravity-ide\brain\fb05af7d-34ac-41c9-8d2c-b30ed5a78ea3"
$assetsDir = "$PSScriptRoot\public\assets"

# Create assets directory if it doesn't exist
if (!(Test-Path $assetsDir)) {
    New-Item -ItemType Directory -Force -Path $assetsDir | Out-Null
    Write-Host "Created assets directory: $assetsDir"
}

# Image files mapping
$files = @{
    "aether_synth_1782055901577.png" = "aether_synth.png"
    "nova_terminal_1782055919687.png" = "nova_terminal.png"
    "helios_engine_1782055938478.png" = "helios_engine.png"
    "krypton_os_1782055956236.png" = "krypton_os.png"
}

foreach ($src in $files.Keys) {
    $dest = $files[$src]
    $srcPath = Join-Path $artifactDir $src
    $destPath = Join-Path $assetsDir $dest

    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination $destPath -Force
        Write-Host "Successfully copied $src to public/assets/$dest"
    } else {
        Write-Warning "Source image not found: $srcPath"
    }
}

Write-Host "Asset setup complete." -ForegroundColor Green
