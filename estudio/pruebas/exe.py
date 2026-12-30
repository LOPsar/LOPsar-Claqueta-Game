import re
A='/tmp/ex/x/resources/app/';G='/home/claude/lopsar-claqueta-game/estudio/'
s=open(G+'index.html').read();n=re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">.*?display=swap">','<link rel="stylesheet" href="letras.css">',s,flags=re.S);assert n!=s and 'letras.css' in n;open(A+'juego/estudio/index.html','w').write(n)
import shutil;shutil.copy('/home/claude/t/musica.ps1',A+'musica.ps1')
m=open(A+'main.js').read();k=m.index("// la radio «Tu música»");m=m[:k]+"""// la radio «Tu música» habla directo con el reproductor de Windows (Spotify o lo que esté sonando)
const {spawn}=require('child_process');let ps=null,buf='';ipcMain.on('musica',(e,k)=>{if(!['pausa','sig','ant','pon','para'].includes(k)||process.platform!=='win32')return;try{if(!ps||ps.exitCode!==null){buf='';ps=spawn('powershell.exe',['-NoLogo','-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'musica.ps1')],{windowsHide:true,stdio:['pipe','pipe','ignore']});ps.on('error',()=>{ps=null;});ps.stdin.on('error',()=>{});ps.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);const p=l.split('|');if(p[0]==='CQ'&&w&&!w.isDestroyed())w.webContents.send('suena',p[1],Buffer.from(p[2]||'','base64').toString('utf8'));}});}ps.stdin.write(k+'\\n');}catch(x){}});app.on('will-quit',()=>{try{ps&&ps.kill();}catch(x){}});
"""
if 'HardwareMediaKeyHandling' not in m:m=m.replace("app.commandLine.appendSwitch('ignore-gpu-blocklist');","app.commandLine.appendSwitch('ignore-gpu-blocklist');app.commandLine.appendSwitch('disable-features','HardwareMediaKeyHandling,MediaSessionService');",1)
open(A+'main.js','w').write(m)
open(A+'puente.js','w').write("const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('claquetaPC',{musica:k=>ipcRenderer.send('musica',String(k)),suena:f=>ipcRenderer.on('suena',(e,s,n)=>f(String(s),String(n)))});\n")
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
  WriteRegStr HKCU "Software\Microsoft\DirectX\UserGpuPreferences" "$INSTDIR\Claqueta Studio.exe" "GpuPreference=2;"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "DisplayName" "Claqueta Studio"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio" "DisplayIcon" "$INSTDIR\Claqueta Studio.exe"
SectionEnd
Section Uninstall
  RMDir /r "$INSTDIR"
  Delete "$DESKTOP\Claqueta Studio.lnk"
  Delete "$SMPROGRAMS\Claqueta Studio.lnk"
  DeleteRegValue HKCU "Software\Microsoft\DirectX\UserGpuPreferences" "$INSTDIR\Claqueta Studio.exe"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Claqueta Studio"
SectionEnd
''')
