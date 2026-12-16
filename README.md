# Esytech CELL

Site institucional da Esytech CELL, assistência técnica de celulares com atendimento em Tijucas — SC.

**Site:** https://eliveltonsantos0793.github.io/esytechcell-site/

## Objetivo
Apresentar serviços e processo de atendimento e permitir que o visitante prepare uma solicitação de orçamento pelo WhatsApp. O site é estático e não possui backend ou banco de dados próprio.

## Tecnologias
- HTML5
- CSS3
- JavaScript puro em módulos ES
- GitHub Pages

Não há dependência de React ou processo de build.

## Organização
- `index.html`: estrutura, conteúdo, metadados e dados estruturados.
- `assets/css/colors.css`: tokens e variáveis visuais.
- `assets/css/style.css`: estilos-base e seções.
- `assets/css/responsive.css`: breakpoints, movimento reduzido e impressão.
- `assets/js/main.js`: inicialização dos módulos.
- `navigation.js`: menu móvel e navegação.
- `comparison.js`: comparador antes/depois.
- `quote-builder.js`: formulário, resumo, WhatsApp e cópia.
- `faq.js`: acordeão FAQ.
- `footer.js`: ano do rodapé.
- `assets/images/`: imagens do site.
- `assets/video/`: vídeo de demonstração.
- `assets/legacy/`: versões externas anteriores preservadas, não carregadas.
- `docs/`: documentação de arquitetura, decisões, manutenção, publicação, testes e histórico.

## Executar localmente
Abra o projeto com um servidor HTTP local (por exemplo, Live Server no VS Code). Os módulos JavaScript ES devem ser testados via HTTP/HTTPS, não abrindo diretamente por `file://`.

## Documentação
Consulte [docs/index.md](docs/index.md).

## Governança
O trabalho é realizado em branches específicas. Mudanças estruturais e funcionais devem atualizar documentação e CHANGELOG. A integração na branch principal deve ocorrer após revisão e validação.
