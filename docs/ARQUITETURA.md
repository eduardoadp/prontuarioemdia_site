# Arquitetura da nova página

## Rotas

- `/` — página institucional e aplicativo Android.
- `/lista-de-espera/` — landing page da campanha.
- `/questionario/` — pesquisa de validação.
- `/obrigado/` — confirmação e compartilhamento.
- `/privacidade/lista-de-espera.html` — aviso específico da pesquisa.

## Organização

- `assets/css/base.css` — identidade visual, navegação, botões, formulários e componentes compartilhados.
- `assets/css/site.css` — estilos exclusivos da página institucional.
- `assets/css/landing.css` — landing page, pesquisa, agradecimento e privacidade.
- `assets/js/config.js` — URLs e configurações centralizadas.
- `assets/js/site.js` — navegação, links da Play Store e compartilhamento.
- `assets/js/forms.js` — envio dos formulários, UTMs, identificação do lead e redirecionamentos.

## Fluxo dos dados

1. A landing page registra nome, e-mail, perfil, consentimentos e origem.
2. Um identificador aleatório de lead é gerado no navegador.
3. O cadastro é enviado ao endpoint configurado.
4. Nome, e-mail, perfil e identificador ficam temporariamente na sessão do navegador.
5. O visitante segue para o questionário.
6. A pesquisa é enviada com o mesmo identificador.
7. O visitante é direcionado à página de agradecimento.

## Segurança

- Nenhuma resposta é gravada no repositório GitHub.
- O modo de demonstração usa somente `sessionStorage`, apagado ao encerrar a sessão.
- O endpoint externo deve ser configurado antes da divulgação.
- A pesquisa não deve solicitar dados de saúde.
