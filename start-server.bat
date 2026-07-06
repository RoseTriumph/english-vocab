@echo off
chcp 65001 >nul
title 🌸 单词打卡 - HTTP服务器

echo.
echo ╔══════════════════════════════════════╗
echo ║  🌸 马卡龙单词打卡 - 本地服务器  ║
echo ╚══════════════════════════════════════╝
echo.

REM 获取本机IP地址
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" ^| findstr /v "203.1" ^| findstr /v "113.1"') do set IP=%%a
set IP=%IP:~1%

echo 📡 本机IP地址: %IP%
echo 🔌 服务端口: 8080
echo.

REM 添加防火墙规则（需要管理员权限，静默执行）
netsh advfirewall firewall add rule name="单词打卡Server" dir=in action=allow protocol=TCP localport=8080 >nul 2>&1

echo ✅ 服务器已启动！
echo.
echo ╔══════════════════════════════════════╗
echo ║                                      ║
echo ║   📱 手机浏览器打开以下地址：       ║
echo ║                                      ║
echo ║   http://%IP%:8080            ║
echo ║                                      ║
echo ║   ⚠️ 手机和电脑必须连接同一个WiFi  ║
echo ║                                      ║
echo ╚══════════════════════════════════════╝
echo.
echo 按 Ctrl+C 停止服务器
echo.

REM 启动HTTP服务器
cd /d "%~dp0"
python -m http.server 8080 --bind 0.0.0.0

pause
