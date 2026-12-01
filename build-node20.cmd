@echo off
REM ==================================================================
REM Build do site-fap-agente com o Node 20 portatil (C:\dev\tools\node20).
REM O PATH muda so nesta sessao (setlocal): o Node 14 padrao da maquina,
REM o nvm e as variaveis permanentes NAO sao alterados.
REM Uso: build-node20.cmd   (rodar antes de cada deploy)
REM Equivale a:
REM   cmd /c "set PATH=C:\dev\tools\node20;%PATH% && cd /d C:\dev\projetos\prevnet\site-fap-agente && npm install && npm run build"
REM ==================================================================
setlocal
set "PATH=C:\dev\tools\node20;%PATH%"
cd /d C:\dev\projetos\prevnet\site-fap-agente || exit /b 1
call npm install || exit /b 1
call npm run build || exit /b 1
endlocal
