# Prontuário em Dia — site institucional e landing page de validação

Este pacote reorganiza o site atual em HTML, CSS e JavaScript puro,
compatível com GitHub Pages e sem processo de build.

## O que está incluído

- Página institucional refatorada.
- Landing page da nova plataforma web.
- Cadastro para lista de acesso antecipado.
- Questionário de validação.
- Página de agradecimento e compartilhamento.
- Aviso de Privacidade específico da pesquisa.
- Captura de parâmetros UTM.
- Fluxo em duas etapas ligado por um identificador de lead.
- Layout responsivo e navegação acessível.
- Sitemap, robots.txt, CNAME e `.nojekyll`.

## Atenção: imagens existentes

Este pacote foi preparado para ser mesclado ao seu repositório atual.

Preserve estes arquivos que já existem no site:

- `assets/logo-full.png`
- `assets/logo-icon.png`, se ainda for utilizado em outras páginas
- `assets/favicon.png`
- `assets/og-image.png`
- demais imagens já publicadas

O pacote inclui uma nova imagem:
`assets/images/og-waitlist.png`.

## 1. Teste local

No Windows, abra o terminal dentro da pasta do projeto e execute:

```bash
py -m http.server 8080
```

Depois acesse:

```text
http://localhost:8080/
http://localhost:8080/lista-de-espera/
```

Não abra os arquivos apenas com duplo clique, porque as rotas absolutas
começam com `/` e precisam de um servidor local.

## 2. Configure o recebimento dos formulários

A página está inicialmente em modo de demonstração.

1. Crie uma conta no Formspree.
2. Crie um novo formulário.
3. Copie o endpoint fornecido, semelhante a:
   `https://formspree.io/f/abcdwxyz`
4. Abra `assets/js/config.js`.
5. Substitua:

```js
formEndpoint: "https://formspree.io/f/SEU_CODIGO",
demoMode: true,
```

por:

```js
formEndpoint: "https://formspree.io/f/abcdwxyz",
demoMode: false,
```

Faça um cadastro e uma pesquisa de teste antes de divulgar.

## 3. Atualização pelo site do GitHub

Caminho recomendado:

1. Abra o repositório que publica `prontuarioemdia.com.br`.
2. Selecione o branch atualmente publicado, normalmente `main`.
3. Crie um novo branch chamado `feature/landing-page-validacao`.
4. Na nova branch, clique em **Add file → Upload files**.
5. Envie o conteúdo desta pasta para a raiz do repositório.
6. Não envie a pasta externa `prontuario-em-dia-site`; envie o conteúdo dela.
7. Preserve as imagens atuais dentro de `assets`.
8. Faça o commit.
9. Teste a branch localmente ou por uma implantação de prévia, quando disponível.
10. Faça o merge para o branch publicado.

## 4. Atualização pelo GitHub Desktop

1. Clone o repositório.
2. Crie a branch `feature/landing-page-validacao`.
3. Copie o conteúdo deste pacote para a pasta clonada.
4. Quando o sistema perguntar, substitua `index.html`.
5. Não apague suas imagens existentes.
6. Confira as alterações no GitHub Desktop.
7. Faça o commit.
8. Publique a branch.
9. Revise e faça o merge.

## 5. Publicação no GitHub Pages

Após o merge:

1. Abra **Settings → Pages** no repositório.
2. Confirme a origem da publicação.
3. Abra **Actions** e acompanhe o deploy, se o projeto utilizar GitHub Actions.
4. Aguarde a conclusão indicada pelo GitHub.
5. Teste o domínio em janela anônima.

O arquivo `CNAME` deve permanecer na raiz com:

```text
prontuarioemdia.com.br
```

## 6. URLs finais

- Site: `https://prontuarioemdia.com.br/`
- Landing page: `https://prontuarioemdia.com.br/lista-de-espera/`
- Questionário: `https://prontuarioemdia.com.br/questionario/`
- Agradecimento: `https://prontuarioemdia.com.br/obrigado/`
- Privacidade da pesquisa:
  `https://prontuarioemdia.com.br/privacidade/lista-de-espera.html`

## 7. Campanhas e UTMs

Exemplos:

```text
https://prontuarioemdia.com.br/lista-de-espera/?utm_source=instagram&utm_medium=organic&utm_campaign=validacao_web
```

```text
https://prontuarioemdia.com.br/lista-de-espera/?utm_source=linkedin&utm_medium=organic&utm_campaign=validacao_web
```

```text
https://prontuarioemdia.com.br/lista-de-espera/?utm_source=whatsapp&utm_medium=referral&utm_campaign=validacao_web
```

Os parâmetros são armazenados durante a sessão e enviados junto com o
cadastro e o questionário.

## 8. Pontos que devem ser revisados antes da campanha

- Endpoint do formulário.
- Modo de demonstração.
- Aviso de Privacidade.
- E-mail de confirmação no serviço escolhido.
- Destinatários que terão acesso às respostas.
- Prazo de retenção.
- Imagem e texto de compartilhamento.
- Testes de celular, computador e acessibilidade.

## 9. Evolução posterior

Esta estrutura é adequada para validação e captação inicial.
Quando houver autenticação, prontuários na nuvem, pagamentos e painel
administrativo, a plataforma deverá permanecer separada do site institucional
e utilizar backend e infraestrutura próprios.
