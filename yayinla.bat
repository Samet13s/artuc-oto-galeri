@echo off
chcp 65001 >nul
cd /d "%~dp0"
where git >nul 2>nul || (echo Git kurulu degil: https://git-scm.com & pause & exit /b)
where gh >nul 2>nul || (echo GitHub CLI kurulu degil: https://cli.github.com & pause & exit /b)

gh auth status >nul 2>nul || gh auth login --web


set GADI=
set GMAIL=
for /f "delims=" %%i in ('git config --global user.name') do set GADI=%%i
for /f "delims=" %%i in ('git config --global user.email') do set GMAIL=%%i
if not defined GADI set /p GADI=Adiniz soyadiniz: 
if not defined GMAIL set /p GMAIL=GitHub e-posta adresiniz: 
git config --global user.name "%GADI%"
git config --global user.email "%GMAIL%"

git init -b main
git add index.html img
git commit -m "Sayfa iskeleti ve arac gorselleri"
git add style.css
git commit -m "Responsive tasarim eklendi"
git add script.js
git commit -m "JavaScript etkilesimleri eklendi"
git add islem.php .htaccess .gitignore
git commit -m "PHP form islemi eklendi"
git add README.md yayinla.bat
git commit -m "README ve yayin betigi"
gh repo create artuc-oto-galeri --public --source=. --push

echo.
echo Simdi InfinityFree FTP bilgilerini girin (panelde "FTP Details" bolumunde).
set /p SUNUCU=FTP sunucusu: 
set /p KULLANICI=FTP kullanici adi: 
curl --ftp-create-dirs -u %KULLANICI% -T "{index.html,style.css,script.js,islem.php,.htaccess}" ftp://%SUNUCU%/htdocs/ --next -u %KULLANICI% -T "img/{beyaz.svg,kirmizi.svg,mavi.svg,gri.svg}" ftp://%SUNUCU%/htdocs/img/
pause
