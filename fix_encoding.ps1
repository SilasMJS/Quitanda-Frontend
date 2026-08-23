(Get-Content -Path "C:/Users/salat/Projeto-Quitanda/Quitanda-Frontend/src/views/ProducerView.vue" -Raw) `
  -replace 'Catologo', 'Catálogo' `
  -replace 'Nenhum produto dispon.vel', 'Nenhum produto disponível' `
  -replace 'Nenhuma atualiza..o recente', 'Nenhuma atualização recente' `
  -replace 'Produtor n.o encontrado', 'Produtor não encontrado' `
  -replace 'fechou ou mudou de endere.o', 'fechou ou mudou de endereço' `
  -replace 'Voltar ao In.cio', 'Voltar ao Início' |
Set-Content -Path "C:/Users/salat/Projeto-Quitanda/Quitanda-Frontend/src/views/ProducerView.vue" -Encoding UTF8
