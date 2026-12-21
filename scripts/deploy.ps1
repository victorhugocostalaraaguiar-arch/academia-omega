# Deploy do site da Academia Omega para o servidor (somente SFTP).
#
# Uso (na pasta do projeto):
#   powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Simular   # build + mostra o que seria enviado
#   powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1            # build + envia de verdade
#
# O que faz:
#   1. roda "npm run build"; se falhar, para e nao envia nada;
#   2. confere se dist\index.html existe;
#   3. envia o conteudo de dist\ para /site por SFTP (sem rsync, sem ssh);
#      os arquivos vao primeiro e o index.html por ultimo, para o site
#      nunca apontar para um arquivo que ainda nao chegou.
#
# A chave privada fica em %USERPROFILE%\.ssh e nunca entra no projeto nem no Git.
# A chave do servidor NAO e aceita automaticamente (StrictHostKeyChecking=yes):
# ela precisa estar no known_hosts, conferida antes pela impressao digital
# ED25519 SHA256:INFzMlZ+PuWW3klNZY6HZLj57NBw/ukYyKiXvnLRpyQ.
# Arquivos antigos em /site nao sao apagados (SFTP em lote nao apaga pastas
# recursivamente); sobras de builds antigos em /site/assets sao inofensivas.

param(
  [string]$Servidor = '34.127.52.231',
  [int]$Porta = 22,
  [string]$Usuario = 'omega',
  [string]$Destino = '/site',
  [string]$Chave = (Join-Path $env:USERPROFILE '.ssh\omega_deploy_ed25519'),
  [switch]$Simular
)

$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $PSScriptRoot
Set-Location $raiz

Write-Host '==> npm run build' -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "Build falhou (codigo $LASTEXITCODE). Nada foi enviado." }

$dist = Join-Path $raiz 'dist'
if (-not (Test-Path (Join-Path $dist 'index.html'))) { throw 'dist\index.html nao existe. Nada foi enviado.' }

# monta o arquivo de comandos do sftp
$linhas = New-Object System.Collections.Generic.List[string]
$linhas.Add("cd `"$Destino`"")
foreach ($pasta in Get-ChildItem $dist -Recurse -Directory | Sort-Object FullName) {
  $rel = $pasta.FullName.Substring($dist.Length + 1).Replace('\', '/')
  $linhas.Add("-mkdir `"$Destino/$rel`"")   # o '-' ignora erro se a pasta ja existe
}
$arquivos = Get-ChildItem $dist -Recurse -File | Sort-Object { $_.Name -eq 'index.html' -and $_.DirectoryName -eq $dist }, FullName
foreach ($arq in $arquivos) {
  $rel = $arq.FullName.Substring($dist.Length + 1).Replace('\', '/')
  $local = $arq.FullName.Replace('\', '/')
  $linhas.Add("put `"$local`" `"$Destino/$rel`"")
}
$linhas.Add('bye')

$lote = Join-Path $env:TEMP 'omega-deploy-sftp.txt'
[System.IO.File]::WriteAllLines($lote, $linhas)

if ($Simular) {
  Write-Host "==> SIMULACAO: $($arquivos.Count) arquivos seriam enviados para ${Usuario}@${Servidor}:$Destino" -ForegroundColor Yellow
  Get-Content $lote
  exit 0
}

if (-not (Test-Path $Chave)) { throw "Chave nao encontrada: $Chave" }

Write-Host "==> Enviando $($arquivos.Count) arquivos para ${Usuario}@${Servidor}:$Destino" -ForegroundColor Cyan
sftp -b $lote -P $Porta -i $Chave -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes "$Usuario@$Servidor"
$codigo = $LASTEXITCODE
Remove-Item $lote -ErrorAction SilentlyContinue
if ($codigo -ne 0) { throw "SFTP falhou (codigo $codigo)." }
Write-Host '==> Deploy concluido.' -ForegroundColor Green
