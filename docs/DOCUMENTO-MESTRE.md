# Documento Mestre — Esytech CELL

**Versão:** 0.1 — rascunho para revisão  
**Data:** 15/12/2026  
**Repositório:** eliveltonsantos0793/esytechcell-site  
**Branch documental:** docs/initial-structure  
**Site:** https://eliveltonsantos0793.github.io/esytechcell-site/

> Este documento registra fatos observados e propostas ainda não aprovadas. Sua criação não autoriza mudanças no código nem no site publicado.

## 1. Finalidade
Consolidar propósito comercial, escopo funcional, decisões técnicas e critérios de qualidade do site. É a referência principal para planejar e avaliar futuras alterações.

## 2. Objetivos
- Apresentar a Esytech CELL como serviço de assistência técnica de celulares com atendimento em Tijucas — SC.
- Explicar serviços, processo de atendimento e diferenciais comerciais.
- Facilitar pedidos de orçamento pelo WhatsApp.
- Transmitir confiança com informações claras e demonstrações reais.
- Manter aplicação estática, leve, responsiva e simples de operar.
- Permitir manutenção gradual sem complexidade tecnológica desnecessária.

## 3. Posicionamento e comunicação
A comunicação atual enfatiza preço claro antes do conserto, atendimento direto, coleta e entrega e garantia informada de 90 dias. Alegações comerciais devem corresponder à operação real. Preços, prazos, cobertura, horários, disponibilidade de peças e condições de garantia precisam ser confirmados antes da publicação. Não publicar avaliações, depoimentos, certificações ou resultados não comprovados.

## 4. Escopo funcional observado
O repositório contém uma página única com apresentação, serviços, processo de atendimento, demonstração antes/depois, preços de referência, perguntas frequentes e contato.

Funcionalidades identificadas no código:
- Navegação adaptada a telas menores.
- Destaque da seção visível com IntersectionObserver.
- Animações de entrada ao rolar, com fallback parcial.
- FAQ em acordeão.
- Formulário que prepara mensagem e abre o WhatsApp.
- Atualização automática do ano no rodapé.
- Vídeo com preload none.

A existência no código não substitui testes funcionais.

## 5. Escopo técnico
**Stack:** HTML5, CSS3, JavaScript puro, Git e GitHub. GitHub Pages é a hospedagem atual observada.

**Fora do escopo atual:** migração para React ou outro framework sem justificativa aprovada; backend e banco de dados no site público; cadastro de clientes; painel administrativo; pagamentos online.

Um sistema interno de ordens de serviço deverá ser avaliado separadamente.

## 6. Organização
A organização documental seguirá o padrão consolidado no portfólio: README.md e CHANGELOG.md na raiz; assets para recursos; docs para documentação; documento-mestre, arquitetura, estrutura, manutenção, publicação, testes, decisões e histórico.

A árvore atual ainda não corresponde integralmente à estrutura-alvo. A reorganização do código e da mídia será planejada após inventário e validação dos caminhos.

## 7. Requisitos de qualidade
- **Responsividade:** funcionar em celulares, tablets e desktops sem sobreposição ou rolagem horizontal indevida.
- **Compatibilidade:** priorizar versões atuais e recentes de Chrome, Safari, Edge, Firefox e Samsung Internet. Só declarar compatibilidade após testes.
- **Acessibilidade:** teclado, foco visível, nomes acessíveis, contraste e respeito a prefers-reduced-motion.
- **Desempenho:** otimizar imagens, fontes, CSS, JavaScript e vídeo; medir antes de declarar resultados.
- **SEO local:** metadados, dados estruturados e informações comerciais coerentes para Tijucas — SC.
- **Privacidade:** não incluir credenciais ou dados de clientes no repositório. Descrever precisamente o fluxo real de dados.

## 8. Requisitos comerciais
- O formulário representa solicitação de orçamento, não preço final garantido para qualquer aparelho.
- O valor final depende de diagnóstico, modelo, peça, disponibilidade e aprovação.
- Pix, cartão, parcelamento, coleta, entrega e garantia devem ser coerentes em toda a página.
- Não publicar preços ou condições desatualizados.

## 9. Governança
1. Auditar antes de alterar.
2. Criar branch específica para cada etapa.
3. Preservar a branch principal main.
4. Registrar decisões que alterem escopo ou arquitetura.
5. Separar documentação, correções funcionais e mudanças visuais.
6. Validar diff e testes antes do Pull Request.
7. Não integrar nem publicar definitivamente sem revisão e autorização do responsável.

## 10. Estado inicial e pendências
- Inventário registrado em historico/AUDITORIA-INICIAL.md.
- HTML contém CSS e JavaScript incorporados.
- Existem assets/css/style.css e assets/js/script.js não referenciados pelo HTML atual; aparentam ser versões anteriores.
- Na branch principal consultada não foram encontrados docs/, CHANGELOG.md, robots.txt ou sitemap.xml.
- README precisa ser alinhado ao código efetivamente carregado.
- Testes reais de navegadores, dispositivos, acessibilidade, desempenho e SEO ainda precisam ser executados.

## 11. Aprovação
Aprovar objetivo, posicionamento, escopo, stack, estrutura documental, fluxo de desenvolvimento e critérios de validação. Mudanças posteriores de escopo devem ser registradas antes da implementação.

## 12. Manutenção
Atualizar este documento quando houver mudança relevante de objetivo, escopo, stack, arquitetura, publicação ou operação comercial. Resultados de testes permanecem nos documentos específicos.
