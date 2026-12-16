# Changelog — Esytech CELL

## 16/12/2026 — Identidade visual da prévia de compartilhamento
- Atualizadas as imagens Open Graph e Twitter para utilizar a logo oficial da Esytech CELL, em URL absoluta no domínio público.
- Incluído texto alternativo para a imagem de compartilhamento.

Mudanças relevantes em ordem cronológica inversa. Detalhes técnicos e evidências ficam em `docs/`.

## 15/12/2026 — Reorganização estrutural

### Estrutura e código
- Extraído o CSS incorporado para `colors.css`, `style.css` e `responsive.css`.
- Extraído o JavaScript incorporado em módulos ES: inicialização, navegação, comparação antes/depois, orçamento/WhatsApp, FAQ e ano do rodapé.
- Atualizado `index.html` para carregar folhas de estilo e o módulo principal.
- Migradas as referências e imagens de `assets/img/` para `assets/images/`, preservando os arquivos originais.
- Preservados os arquivos externos anteriores em `assets/legacy/`; eles não são carregados pelo site.
- Mantido o vídeo existente, sem recompressão nesta alteração.

### Validação
- Conferidas estaticamente as referências, importações e organização dos módulos.
- Testes em navegadores/dispositivos reais, acessibilidade automatizada e Lighthouse permanecem pendentes e registrados em `docs/TESTES-E-VALIDACAO.md`.
- Nenhuma dependência, framework ou etapa de build foi adicionada.
