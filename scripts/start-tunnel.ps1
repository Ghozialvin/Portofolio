#!/usr/bin/env pwsh
# =============================================================
# start-tunnel.ps1 — Jalankan Vite dev server + Cloudflare Tunnel
# =============================================================
# Cara pakai:
#   cd "d:\Portos\Template Porto\my-webporto-rect"
#   .\scripts\start-tunnel.ps1
#
# Script ini akan:
#   1. Menjalankan `npm run dev` di background (port 5173)
#   2. Menunggu server siap
#   3. Membuka Cloudflare Quick Tunnel ke port 5173
#      → URL publik muncul di output cloudflared (trycloudflare.com)
#
# CATATAN:
#   - Quick Tunnel = gratis, temporary, tidak butuh login.
#   - URL berubah setiap kali dijalankan.
#   - Untuk URL permanen, gunakan `cloudflared tunnel create` (butuh akun Cloudflare).
# =============================================================

$ErrorActionPreference = "Stop"
$devPort = 5173
$projectRoot = Split-Path -Parent $PSScriptRoot

Write-Host ""
Write-Host "🚀  Starting Vite dev server + Cloudflare Tunnel..." -ForegroundColor Cyan
Write-Host "    Project: $projectRoot" -ForegroundColor Gray
Write-Host ""

# 1. Pastikan .env ada
if (-not (Test-Path "$projectRoot\.env")) {
    Write-Host "⚠️  .env tidak ditemukan! Menyalin dari .env.example..." -ForegroundColor Yellow
    if (Test-Path "$projectRoot\.env.example") {
        Copy-Item "$projectRoot\.env.example" "$projectRoot\.env"
        Write-Host "   Salin sudah. Mohon isi nilai VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di .env" -ForegroundColor Yellow
    } else {
        Write-Host "   .env.example juga tidak ada. Lanjut tanpa Supabase." -ForegroundColor DarkYellow
    }
}

# 2. Start Vite dev server di background
Write-Host "▶  Starting npm run dev (port $devPort)..." -ForegroundColor Green
$viteJob = Start-Process -FilePath "cmd.exe" `
    -ArgumentList "/c npm run dev" `
    -WorkingDirectory $projectRoot `
    -NoNewWindow -PassThru

Write-Host "   Vite PID: $($viteJob.Id)" -ForegroundColor Gray

# 3. Tunggu server siap (max 30 detik)
Write-Host "⏳  Waiting for Vite to be ready..." -ForegroundColor Yellow
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Seconds 1
    try {
        $r = Invoke-WebRequest -Uri "http://localhost:$devPort" -TimeoutSec 1 -UseBasicParsing -ErrorAction SilentlyContinue
        if ($r.StatusCode -eq 200) { $ready = $true; break }
    } catch {}
}

if (-not $ready) {
    Write-Host "⚠️  Vite mungkin belum siap, lanjut saja..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "✅  Vite running at: http://localhost:$devPort" -ForegroundColor Green
Write-Host ""
Write-Host "🌐  Opening Cloudflare Quick Tunnel..." -ForegroundColor Cyan
Write-Host "    (Lihat URL trycloudflare.com di bawah)" -ForegroundColor Gray
Write-Host ""

# 4. Jalankan cloudflared quick tunnel (blocking — Ctrl+C untuk stop)
try {
    cloudflared tunnel --url "http://localhost:$devPort"
} finally {
    Write-Host ""
    Write-Host "🛑  Tunnel closed. Stopping Vite..." -ForegroundColor Red
    if (-not $viteJob.HasExited) {
        Stop-Process -Id $viteJob.Id -Force -ErrorAction SilentlyContinue
    }
    Write-Host "✅  Done." -ForegroundColor Green
}
