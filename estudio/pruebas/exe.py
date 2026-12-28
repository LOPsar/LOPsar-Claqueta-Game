import re
A='/tmp/ex/x/resources/app/';G='/home/claude/lopsar-claqueta-game/estudio/'
s=open(G+'index.html').read();n=re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">.*?display=swap">','<link rel="stylesheet" href="letras.css">',s,flags=re.S);assert n!=s and 'letras.css' in n;open(A+'juego/estudio/index.html','w').write(n)
m=open(A+'main.js').read()
if 'preload' not in m:
    m=m.replace("webPreferences:{","webPreferences:{preload:path.join(__dirname,'puente.js'),",1).replace("{app,BrowserWindow,","{app,BrowserWindow,ipcMain,",1)
    m+="""// la radio «Tu música» manda las teclas de música de Windows: las obedece Spotify o lo que esté sonando
const {spawn}=require('child_process');let ps=null;ipcMain.on('musica',(e,k)=>{const c={pausa:179,sig:176,ant:177}[k];if(!c||process.platform!=='win32')return;try{if(!ps||ps.exitCode!==null){ps=spawn('powershell.exe',['-NoLogo','-NoProfile','-NonInteractive','-Command','-'],{windowsHide:true,stdio:['pipe','ignore','ignore']});ps.on('error',()=>{ps=null;});ps.stdin.write('$w=New-Object -ComObject WScript.Shell\\n');}ps.stdin.write(`$w.SendKeys([char]${c})\\n`);}catch(x){}});app.on('will-quit',()=>{try{ps&&ps.kill();}catch(x){}});
"""
    open(A+'main.js','w').write(m)
open(A+'puente.js','w').write("const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('claquetaPC',{musica:k=>ipcRenderer.send('musica',String(k))});\n")
open('/tmp/ex/i.nsi','w').write(r'''Unicode true
!include MUI2.nsh
Name "Claqueta Studio"
OutFile "Instalar-Claqueta-Studio.exe"
InstallDir "$LOCALAPPDATA\Programs\Claqueta Studio"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define MUI_FINISHPAGE_RUN "$INSTDIR\Claqueta Studio.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Claqueta Studio"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"
Section
  RMDir /r "$INSTDIR\resources\app"
  SetOutPath "$INSTDIR"
  File /r "/tmp/ex/x/*"
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  CreateShortcut "$DESKTOP\Claqueta Studio.lnk" "$INSTDIR\Claqueta Studio.exe"
  CreateShortcut "$SMPROGRAMS\Claqueta Studio.lnk" "$INSTDIR\Claqueta Studio.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "DisplayName" "Claqueta Studio"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "DisplayIcon" "$INSTDIR\Claqueta Studio.exe"
SectionEnd
Section Uninstall
  RMDir /r "$INSTDIR"
  Delete "$DESKTOP\Claqueta Studio.lnk"
  Delete "$SMPROGRAMS\Claqueta Studio.lnk"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio"
SectionEnd
''')
