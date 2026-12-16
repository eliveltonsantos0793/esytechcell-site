# Arquitetura — Esytech CELL

**Versão:** 0.2 — módulos externos por responsabilidade  
**Data:** 15/12/2026

## 1. Visão geral
Site institucional estático hospedado no GitHub Pages. Utiliza HTML5, CSS3 e JavaScript puro em módulos ES, sem backend, banco de dados, framework ou processo de build.

## 2. Apresentação
- `index.html`: conteúdo, estrutura semântica, metadados e dados estruturados.
- `assets/css/colors.css`: tokens e variáveis visuais.
- `assets/css/style.css`: estilos-base e seções.
- `assets/css/responsive.css`: breakpoints, movimento reduzido e impressão.

As folhas são carregadas na ordem tokens, estilos-base e responsividade.

## 3. Interação
`assets/js/main.js` importa e inicializa os módulos:

| Módulo | Responsabilidade |
|---|---|
| navigation.js | Menu móvel e fechamento após navegação |
| comparison.js | Controle do comparador antes/depois por faixa e ponteiro |
| quote-builder.js | Campos, resumo, mensagem, WhatsApp e cópia |
| faq.js | Acordeão de perguntas frequentes |
| footer.js | Atualização do ano no rodapé |

O HTML carrega `main.js` com `type="module"`. O navegador resolve importações relativas sem bundler.

## 4. Recursos
- Imagens em `assets/images/`.
- Vídeo em `assets/video/antes-depois.mp4`.
- CSS e JavaScript externos anteriores preservados em `assets/legacy/`, sem referência no HTML.
- Fontes carregadas do Google Fonts.

## 5. Orçamento
1. Visitante informa modelo, problema, atendimento e detalhes.
2. O módulo atualiza resumo e mensagem.
3. A URL do WhatsApp é montada com `encodeURIComponent`.
4. O visitante abre o WhatsApp, revisa e envia.

O site não armazena solicitações em backend próprio.

## 6. Segurança e limites
Todo código frontend é público. Não inserir credenciais ou dados pessoais de clientes. Validação no navegador não substitui validação no servidor. Um sistema interno de clientes/ordens de serviço será projeto separado.
