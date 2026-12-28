# arma el instalador de Windows a partir del anterior (base de Electron ya extraída en /tmp/ex/x)
set -e
B=/tmp/ex/x; A=$B/resources/app; G=/home/claude/lopsar-claqueta-game
rm -r "$A/juego/estudio/src" "$A/juego/estudio/rec" "$A/juego/voz"; cp -r $G/estudio/src $G/estudio/rec "$A/juego/estudio/"; cp -r $G/voz "$A/juego/"; cp $G/estudio/estilo.css "$A/juego/estudio/"; rm -r "$A/juego/estudio/rec/movil"
cp -r /tmp/ex/letras "$A/juego/estudio/rec/"; rm -f "$B/Desinstalar.exe"
python3 /home/claude/t/exe.py
cd /tmp/ex; makensis -V2 i.nsi; ls -la /tmp/ex/Instalar-Claqueta-Studio.exe
