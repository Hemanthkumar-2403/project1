Write-Host "Downloading placeholder images..." -ForegroundColor Green

$imageList = @(
    @{name='category-wedding.jpg'; url='https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop'},
    @{name='category-corporate.jpg'; url='https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop'},
    @{name='category-events.jpg'; url='https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop'},
    @{name='wedding2.jpg'; url='https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=600&fit=crop'},
    @{name='wedding3.jpg'; url='https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop'},
    @{name='wedding4.jpg'; url='https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=600&fit=crop'},
    @{name='corporate1.jpg'; url='https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop'},
    @{name='corporate2.jpg'; url='https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop'},
    @{name='corporate3.jpg'; url='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop'},
    @{name='corporate4.jpg'; url='https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=600&fit=crop'},
    @{name='event1.jpg'; url='https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=600&fit=crop'},
    @{name='event2.jpg'; url='https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=600&fit=crop'},
    @{name='event3.jpg'; url='https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&h=600&fit=crop'},
    @{name='event4.jpg'; url='https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=600&fit=crop'},
    @{name='profile.jpg'; url='https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=500&fit=crop'}
)

foreach ($image in $imageList) {
    $outputPath = Join-Path "images" $image.name
    
    if (Test-Path $outputPath) {
        Write-Host "Skipping $($image.name) - already exists" -ForegroundColor Yellow
    } else {
        Write-Host "Downloading $($image.name)..." -ForegroundColor Cyan
        try {
            Invoke-WebRequest -Uri $image.url -OutFile $outputPath -ErrorAction Stop
            Write-Host "Downloaded $($image.name)" -ForegroundColor Green
        } catch {
            Write-Host "Failed to download $($image.name)" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "Image download complete!" -ForegroundColor Green
Write-Host "Note: These are placeholder images. Replace with actual client photos for production." -ForegroundColor Yellow
