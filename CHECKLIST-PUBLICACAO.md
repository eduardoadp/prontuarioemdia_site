# Checklist de publicação

## Antes de enviar ao GitHub

- [ ] Fazer download ou clone do repositório atual.
- [ ] Criar uma cópia de segurança.
- [ ] Confirmar que `assets/logo-full.png`, `assets/favicon.png` e `assets/og-image.png` continuam no repositório.
- [ ] Criar um formulário no Formspree.
- [ ] Editar `assets/js/config.js`.
- [ ] Substituir `SEU_CODIGO` pelo código real do endpoint.
- [ ] Alterar `demoMode: true` para `demoMode: false`.
- [ ] Revisar o Aviso de Privacidade com apoio jurídico ou de privacidade.
- [ ] Testar o fluxo completo em ambiente local.

## Testes obrigatórios

- [ ] Página inicial abre sem erros.
- [ ] Link da Play Store abre o aplicativo correto.
- [ ] `/lista-de-espera/` abre corretamente.
- [ ] Cadastro chega ao serviço de formulários.
- [ ] O cadastro redireciona para `/questionario/`.
- [ ] A pesquisa chega ao serviço de formulários.
- [ ] O questionário redireciona para `/obrigado/`.
- [ ] Botão de compartilhamento funciona no celular.
- [ ] Layout funciona em celular e computador.
- [ ] Parâmetros UTM aparecem nas respostas.
- [ ] Arquivo `CNAME` permanece na raiz.
- [ ] Política atual do aplicativo continua acessível.

## Depois de publicar

- [ ] Abrir `https://prontuarioemdia.com.br/`.
- [ ] Abrir `https://prontuarioemdia.com.br/lista-de-espera/`.
- [ ] Fazer um cadastro real de teste.
- [ ] Fazer uma pesquisa real de teste.
- [ ] Excluir as respostas de teste.
- [ ] Conferir o deploy em GitHub Actions ou Settings → Pages.
- [ ] Testar em janela anônima e no celular.
