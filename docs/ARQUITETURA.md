# Arquitetura — Esytech CELL

**Versão:** 0.1 — baseline inicial  
**Data:** 15/12/2026

## 1. Visão geral
O site é estático. O navegador recebe HTML, CSS, JavaScript e mídia hospedados no GitHub Pages. Não há backend ou banco de dados próprio identificado no escopo atual.

A arquitetura-alvo permanece HTML5, CSS3 e JavaScript puro. A separação física será concluída depois de confirmar o código efetivamente utilizado.

## 2. Estado atual verificado

### HTML
- index.html contém página, metadados, JSON-LD, conteúdo, estilos e script incorporados.
- O arquivo possui aproximadamente 1.403 linhas na branch main consultada em 15/12/2026.

### CSS
- O HTML contém bloco style incorporado.
- assets/css/style.css existe, mas não é referenciado pelo HTML atual.
- A folha externa aparenta pertencer a uma versão anterior e não deve ser conectada ou removida sem comparação.

### JavaScript
- O HTML contém script incorporado para as interações.
- assets/js/script.js existe, mas não é referenciado pelo HTML atual.
- O arquivo externo aparenta pertencer a uma implementação anterior. Não carregá-lo junto com o script incorporado sem análise de duplicidade.

### Recursos e serviços externos
- Imagens em assets/img/.
- Vídeo em assets/video/antes-depois.mp4.
- Fontes externas do Google Fonts.
- WhatsApp como canal de contato e destino do formulário.

## 3. Fluxos principais

### Orçamento
1. Visitante preenche os campos.
2. JavaScript organiza as informações.
3. A mensagem é codificada para URL.
4. O navegador abre wa.me com a mensagem.
5. O visitante revisa e envia pelo WhatsApp.

O site não registra ordem de serviço nem persiste os dados em banco de dados.

### Navegação e interações
- Menu móvel controlado por JavaScript.
- Destaque de navegação e animações com IntersectionObserver.
- FAQ controla expansão das respostas.
- Ano do rodapé atualizado no carregamento.

### Mídia
O vídeo utiliza preload none e imagem de capa. O arquivo possui aproximadamente 7,4 MB e deve ser avaliado em testes de desempenho.

## 4. Arquitetura-alvo proposta
- HTML para estrutura e conteúdo.
- CSS externo para identidade visual, componentes e responsividade.
- JavaScript externo para interações.
- Recursos visuais agrupados em assets/.
- Documentação em docs/.

Modularização adicional só será adotada se a quantidade de funcionalidades justificar. Não criar módulos artificiais ou dependências desnecessárias.

## 5. Limites de segurança
- Código frontend é público e inspecionável.
- Não inserir segredos, tokens, senhas ou credenciais.
- Validação no navegador não substitui validação no servidor.
- Não coletar ou armazenar dados além do fluxo informado.
- Construir mensagens de WhatsApp com codificação correta dos parâmetros.

## 6. Evolução futura
Um sistema interno de clientes e ordens de serviço poderá ser avaliado separadamente. Se criado, deverá ter autenticação, autorização, proteção de dados e backend próprios, sem expor dados operacionais no site público.
