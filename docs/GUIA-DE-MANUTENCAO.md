# Guia de Manutenção — Esytech CELL

**Versão:** 0.2 — estrutura modular  
**Data:** 15/12/2026

## 1. Antes de alterar
1. Consulte o Documento Mestre e os registros relevantes.
2. Trabalhe em branch específica.
3. Identifique referências e comportamento atual.
4. Evite misturar alterações de conteúdo, visual, lógica e publicação.
5. Revise o diff e atualize a documentação.

## 2. HTML, CSS e JavaScript
- HTML, metadados e dados estruturados: `index.html`.
- Tokens visuais: `assets/css/colors.css`.
- Estilos gerais e seções: `assets/css/style.css`.
- Responsividade, movimento reduzido e impressão: `assets/css/responsive.css`.
- Inicialização: `assets/js/main.js`.
- Menu, comparador, orçamento, FAQ e rodapé: módulos separados em `assets/js/`.
- Criar módulo novo somente quando houver responsabilidade distinta e benefício de manutenção.
- Não carregar os arquivos de `assets/legacy/` junto com a implementação ativa.
- Manter módulos ES nativos; não introduzir framework ou bundler sem justificativa documentada.

## 3. Condições comerciais
Conferir preço, parcelas, modelos, disponibilidade, garantia, coleta e entrega antes de atualizar. Verificar todas as ocorrências em HTML e JavaScript.

## 4. Imagens e vídeo
Confirmar finalidade e referências. Manter texto alternativo útil, avaliar formatos e dimensões. Não remover imagens semelhantes sem comparar conteúdo. Testar vídeo em dispositivos móveis e conexões limitadas.

## 5. Formulário e WhatsApp
Validar campos, codificação de acentos e quebras de linha, número de destino, conteúdo da mensagem e abertura em dispositivos móveis/desktop. O site prepara uma mensagem; não envia nem armazena em backend próprio.

## 6. Publicação e proteção
Testar caminhos relativos e módulos ES via servidor HTTP. Não incluir dados de clientes, IMEI, credenciais, tokens ou senhas no repositório.
