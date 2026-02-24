@echo off
echo ========================================
echo Spring Boot アプリケーションを起動します
echo ========================================

REM Javaバージョンのチェック
echo Javaバージョンを確認しています...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [エラー] Javaがインストールされていません。
    echo このプロジェクトにはJava 17以上（推奨: Java 21）が必要です。
    echo.
    echo Java 21のダウンロード:
    echo https://www.oracle.com/java/technologies/downloads/#java21
    echo.
    pause
    exit /b 1
)

REM Javaバージョンの取得とチェック
for /f "tokens=3" %%i in ('java -version 2^>^&1 ^| findstr /i "version"') do (
    set JAVA_VERSION=%%i
    goto :check_version
)
:check_version
echo 現在のJavaバージョン: %JAVA_VERSION%
echo.
echo [注意] Spring Boot 3.5.9にはJava 17以上が必要です。
echo 現在のJavaバージョンが17未満の場合、起動に失敗します。
echo.

cd /d %~dp0
echo Mavenでアプリケーションを起動しています...
echo.
call mvnw.cmd spring-boot:run
if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo エラーが発生しました。
    echo ========================================
    echo.
    echo 考えられる原因:
    echo 1. Javaバージョンが17未満（Java 17以上が必要です）
    echo 2. データベースが起動していない（MySQLが必要です）
    echo 3. 依存関係のダウンロードエラー
    echo.
    echo 解決方法:
    echo - Java 21をインストールしてください
    echo - JAVA_HOME環境変数をJava 21に設定してください
    echo - MySQLが起動していることを確認してください
    echo.
    pause
    exit /b %errorlevel%
)
pause
