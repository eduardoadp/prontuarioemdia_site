# Atualização final — Questionário V1.3 + vídeo de agradecimento

Esta atualização incorpora o questionário aprovado, as regras condicionais e o vídeo institucional na página final.

## Arquivos alterados

- `questionario/index.html`
- `obrigado/index.html`
- `assets/js/forms.js`
- `assets/js/site.js`
- `assets/js/config.js`
- `assets/css/base.css`
- `assets/css/landing.css`

## Arquivos adicionados

- `assets/video/agradecimento-prontuario-em-dia.mp4`
- `assets/images/poster-video-agradecimento.jpg`

## Configuração já aplicada

- Formspree: `https://formspree.io/f/xjgnddlb`
- `demoMode: false`
- Google Play, Instagram e YouTube configurados em `assets/js/config.js`
- Redirecionamento compatível com `localhost` e com o domínio publicado

## Como aplicar no repositório

1. Extraia o pacote.
2. Copie as pastas e arquivos internos para a raiz de `prontuarioemdia_site`.
3. Confirme a substituição dos arquivos existentes.
4. Não apague as imagens já existentes no repositório, especialmente:
   - `assets/logo-full.png`
   - `assets/favicon.png`
   - `assets/og-image.png`
5. Teste localmente antes do commit.

## Teste local

Na pasta do repositório:

```bat
npx serve . -l 8080
```

Acesse:

- `http://localhost:8080/lista-de-espera/`
- `http://localhost:8080/questionario/`
- `http://localhost:8080/obrigado/`

## Fluxos que devem ser testados

1. Cadastro na lista de espera e redirecionamento para o questionário.
2. Aplicativo e portal exibindo campos condicionais obrigatórios.
3. “Não vivenciei nenhuma dessas situações” desmarcando as demais opções.
4. Ranking exibido apenas quando houver alguma dor vivenciada.
5. Impossibilidade de repetir a mesma dor no ranking.
6. Escala de impacto exibida depois da escolha do principal incômodo.
7. Compartilhamento com opção exclusiva “Não vejo necessidade”.
8. Seleção de no máximo três funcionalidades.
9. “Talvez” ou “Não” exibindo a pergunta sobre barreiras de adoção.
10. Seleção de no máximo duas barreiras.
11. Envio para o Formspree e redirecionamento para a página de agradecimento.
12. Reprodução do vídeo, poster, Google Play, Instagram, YouTube e compartilhamento.

## Conferência no Formspree

Cada participante deve gerar duas submissões:

- `form_stage = waitlist`
- `form_stage = questionnaire`

As duas submissões devem apresentar o mesmo `lead_id`.

O questionário envia também:

- `questionnaire_version = 1.3`
- UTMs, página de origem, fuso horário e data de envio
- ranking das dores em campos separados
- intensidade da principal dor
- intenção de uso e barreiras condicionais

## Substituição futura do vídeo

O vídeo atual possui aproximadamente 10 segundos, resolução 1280 × 720 e tamanho aproximado de 2,6 MB.

Para trocar o vídeo sem alterar o código, substitua o arquivo mantendo o nome:

`assets/video/agradecimento-prontuario-em-dia.mp4`

Para atualizar a capa, substitua também:

`assets/images/poster-video-agradecimento.jpg`
