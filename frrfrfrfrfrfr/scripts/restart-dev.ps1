#!/usr/bin/env pwsh
# Skrypt do czyszczenia portów i restartowania aplikacji

Write-Host "=== HEXXXO DEV RESTART SCRIPT ===" -ForegroundColor Cyan
Write-Host ""

# 1. Zabij wszystkie procesy Node.js
Write-Host "[1/4] Zabijanie procesów Node.js..." -ForegroundColor Yellow
try {
    $nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
    if ($nodeProcesses) {
        $nodeProcesses | Stop-Process -Force
        Write-Host "  ✓ Zabito $($nodeProcesses.Count) procesów Node.js" -ForegroundColor Green
    } else {
        Write-Host "  ✓ Brak aktywnych procesów Node.js" -ForegroundColor Green
    }
} catch {
    Write-Host "  ✗ Błąd przy zabijaniu procesów: $_" -ForegroundColor Red
}

Start-Sleep -Seconds 1

# 2. Wyczyść porty 5000-5110
Write-Host ""
Write-Host "[2/4] Czyszczenie portów 5000-5110..." -ForegroundColor Yellow
$ports = 5000, 5010, 5020, 5030, 5040, 5050, 5060, 5070, 5080, 5090, 5100, 5110
$killedCount = 0

foreach ($port in $ports) {
    try {
        $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        if ($connections) {
            foreach ($conn in $connections) {
                $process = Get-Process -Id $conn.OwningProcess -ErrorAction SilentlyContinue
                if ($process) {
                    Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
                    $killedCount++
                }
            }
        }
    } catch {
        # Port nie jest używany - OK
    }
}

if ($killedCount -gt 0) {
    Write-Host "  ✓ Zwolniono $killedCount portów" -ForegroundColor Green
} else {
    Write-Host "  ✓ Wszystkie porty wolne" -ForegroundColor Green
}

Start-Sleep -Seconds 2

# 3. Wyczyść cache npm (opcjonalnie)
Write-Host ""
Write-Host "[3/4] Czyszczenie cache..." -ForegroundColor Yellow
try {
    # Usuń pliki .turbo cache jeśli istnieją
    if (Test-Path ".\.turbo") {
        Remove-Item -Path ".\.turbo" -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "  ✓ Wyczyszczono cache .turbo" -ForegroundColor Green
    } else {
        Write-Host "  ✓ Brak cache do wyczyszczenia" -ForegroundColor Green
    }
} catch {
    Write-Host "  ✗ Błąd przy czyszczeniu cache: $_" -ForegroundColor Red
}

# 4. Uruchom aplikację
Write-Host ""
Write-Host "[4/4] Uruchamianie aplikacji..." -ForegroundColor Yellow
Write-Host ""
Write-Host "=== STARTING DEV SERVER ===" -ForegroundColor Cyan
Write-Host ""

npm run dev
