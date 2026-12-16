# Publicação e Hospedagem — Esytech CELL

**Versão:** 0.2 — módulos ES e estrutura atual  
**Data:** 15/12/2026

## 1. Hospedagem
URL pública associada ao projeto: https://eliveltonsantos0793.github.io/esytechcell-site/ . Confirmar a origem de publicação nas configurações do GitHub Pages antes de alterar o fluxo.

## 2. Fluxo
1. Atualizar a branch de trabalho a partir da referência correta.
2. Criar branch específica.
3. Implementar e testar via servidor HTTP local.
4. Revisar diff, referências e módulos ES.
5. Abrir Pull Request para `main`.
6. Integrar após revisão/autorização.
7. Aguardar o deploy do GitHub Pages e verificar a URL pública.

## 3. Cuidados
- A página carrega JavaScript ES com `type="module"`; testar por HTTP/HTTPS, não por `file://`.
- Manter caminhos relativos válidos no subdiretório `/esytechcell-site/`.
- Conferir maiúsculas/minúsculas e carregamento de CSS, JS, imagens e vídeo.
- Não presumir domínio personalizado ou DNS sem confirmação.

## 4. Checklist pós-publicação
Conferir abertura da página, layout, console, recursos, menu, comparador, formulário/WhatsApp, FAQ e metadados.
