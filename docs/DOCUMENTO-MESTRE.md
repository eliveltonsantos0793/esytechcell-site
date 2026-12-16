# Documento Mestre — Esytech CELL

**Versão:** 0.5 — reorganização estrutural implementada  
**Data:** 15/12/2026  
**Repositório:** eliveltonsantos0793/esytechcell-site  
**Branch documental:** docs/initial-structure  
**Site:** https://eliveltonsantos0793.github.io/esytechcell-site/

> Este documento registra fatos observados, decisões de planejamento e itens sujeitos à validação. A aprovação do plano não equivale à autorização automática para integrar alterações na branch principal ou publicar mudanças no site.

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

**Diretriz técnica:** manter HTML, CSS e JavaScript nativos (Vanilla JS) para o site institucional estático. React ou outro framework não será introduzido sem necessidade técnica demonstrável, justificativa documentada e aprovação prévia.

**Fora do escopo atual:** migração para React ou outro framework sem justificativa aprovada; backend e banco de dados no site público; cadastro de clientes; painel administrativo; pagamentos online.

Um sistema interno de ordens de serviço deverá ser avaliado separadamente.

## 6. Organização
A organização seguirá um padrão unificado da ES Tecnologia: localização dos recursos inspirada no portfólio e separação por responsabilidade inspirada na Barbearia. O objetivo é que cada arquivo tenha uma função clara, facilitando manutenção, diagnóstico e evolução sem introduzir módulos vazios ou complexidade desnecessária.

### Estrutura-alvo proposta

```text
esytechcell-site/
├── index.html
├── README.md
├── CHANGELOG.md
├── assets/
│   ├── css/
│   │   ├── colors.css
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── main.js
│   │   ├── navigation.js
│   │   ├── comparison.js
│   │   ├── quote-builder.js
│   │   ├── faq.js
│   │   └── footer.js
│   ├── images/
│   ├── video/
│   └── legacy/
└── docs/
    ├── index.md
    ├── DOCUMENTO-MESTRE.md
    ├── ARQUITETURA.md
    ├── ESTRUTURA-DO-PROJETO.md
    ├── GUIA-DE-MANUTENCAO.md
    ├── PUBLICACAO-E-HOSPEDAGEM.md
    ├── TESTES-E-VALIDACAO.md
    ├── decisoes/
    │   └── DECISOES-TECNICAS.md
    └── historico/
        └── AUDITORIA-INICIAL.md
```

A estrutura foi implementada na branch de reorganização. Arquivos não necessários ao escopo atual — como `components.css`, `privacy.css`, `scripts/` e `.github/workflows/` — não foram criados.

### Regras de organização por responsabilidade

- **HTML:** páginas públicas na raiz enquanto o site permanecer pequeno e institucional. O HTML deve estruturar o conteúdo e carregar os arquivos externos, sem concentrar grandes blocos de CSS e JavaScript incorporados.
- **CSS — `assets/css/`:**
  - `colors.css`: variáveis CSS, paleta, tipografia e tokens globais de design.
  - `style.css`: reset/base, estrutura global, seções e estilos principais.
  - `responsive.css`: media queries, breakpoints e ajustes específicos para celular, tablet e desktop.
- **JavaScript — `assets/js/`:**
  - `main.js`: ponto de entrada; importa e inicializa os módulos necessários.
  - `navigation.js`: menu, navegação móvel e estado da seção ativa, se confirmado na auditoria.
  - `comparison.js`: controle do comparador de imagens antes/depois.
  - `quote-builder.js`: formulário, resumo, montagem da mensagem, WhatsApp e cópia.
  - `faq.js`: interação de abertura e fechamento das perguntas frequentes.
  - `footer.js`: atualização do ano no rodapé.
  - Um módulo `data.js` só será criado se houver conjuntos de dados que devam ser mantidos separados da lógica.
- **Imagens:** padronizar em `assets/images/`. A migração de `assets/img/` para `assets/images/` foi implementada na branch de reorganização; as referências do HTML e metadados foram atualizadas. Avaliar formatos responsivos e WebP/AVIF quando compatíveis.
- **Vídeos:** manter em `assets/video/` se continuarem necessários; avaliar compressão, dimensões e carregamento.
- **Scripts e automações:** ferramentas auxiliares ficam em `scripts/`; workflows em `.github/workflows/`. Só adotar quando houver processo repetitivo, ferramenta definida e manutenção justificável.
- **Documentação:** manter em `docs/`, com decisões em `docs/decisoes/` e registros de auditoria/etapas em `docs/historico/`.
- **Arquivos de governança:** manter `README.md` e `CHANGELOG.md` na raiz. `robots.txt` e `sitemap.xml` só devem ser criados ou ajustados depois de confirmar domínio, URL canônica e intenção de indexação.

### Regras de dependência e carregamento

- Os arquivos CSS devem ser carregados em ordem coerente: tokens/cores antes dos estilos gerais e ajustes responsivos depois das regras-base.
- O JavaScript deve ter um ponto de entrada claro (`main.js`) e módulos com responsabilidades delimitadas.
- O HTML utiliza módulos ES (`type="module"`) e importações relativas; validar carregamento em HTTP/HTTPS e no subdiretório do GitHub Pages.
- Evitar declarar a mesma função, variável global ou regra CSS em mais de um módulo.
- Não dividir código por quantidade de linhas: dividir por responsabilidade, coesão e necessidade de manutenção.
- Se a auditoria demonstrar que um módulo separado não agrega valor, manter a função no módulo mais próximo e registrar a decisão.

### Estado e restrições da migração

A estrutura acima corresponde à reorganização implementada na branch `refactor/structure-by-responsibility`. O CSS ativo foi extraído em `colors.css`, `style.css` e `responsive.css`; o JavaScript ativo foi dividido em módulos ES. Os antigos arquivos externos não referenciados foram preservados em `assets/legacy/`. As imagens foram movidas para `assets/images/` e as referências atualizadas.

Nenhum arquivo deve ser movido, sobrescrito ou excluído apenas para fazer a árvore coincidir com a proposta. Antes da migração, comparar os conteúdos incorporados e externos, localizar todas as referências (HTML, CSS, JavaScript, metadados e configurações de publicação), identificar a versão efetivamente utilizada e registrar o plano de transição. Preservar cópias/versões no histórico Git e validar os caminhos após cada mudança.

A padronização em `assets/css/`, `assets/js/` e `assets/images/` busca consistência com o portfólio e facilidade de manutenção. A estrutura da Barbearia serve como referência para modularização e otimização quando necessárias, mas não será copiada integralmente: o Esytech CELL deve permanecer simples e proporcional ao seu escopo.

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

## 9. Plano de correções e aprimoramento
A auditoria inicial será tratada em **oito etapas sequenciais**, com escopo controlado e validação ao final de cada etapa. A divisão permite corrigir primeiro a base estrutural, depois comportamento e qualidade, reduzindo o risco de introduzir regressões.

### Etapa 1 — Consolidação e organização do código
- Inspecionar integralmente index.html, assets/css/style.css e assets/js/script.js.
- Comparar o CSS e o JavaScript incorporados no HTML com os arquivos externos, identificando versões, diferenças, dependências e duplicidades.
- Definir a fonte de verdade de cada recurso antes de qualquer remoção ou substituição.
- Extrair o CSS e JavaScript incorporados e separá-los por responsabilidade, preservando a implementação ativa e os comportamentos existentes.
- Migrar `assets/img/` para `assets/images/` e atualizar as referências de imagens e metadados.
- Corrigir referências e caminhos relativos sem alterar indevidamente o comportamento existente.
- Não excluir arquivos legados até que seu conteúdo tenha sido comparado e sua inutilização comprovada.
- Registrar no diff os movimentos/renomeações e validar a página após cada grupo de mudanças.

**Estado:** extração e modularização implementadas; validação estática concluída. Testes funcionais em navegadores e dispositivos permanecem pendentes.

**Critério de conclusão integral:** além da implementação, executar testes de regressão em navegador e registrar resultados.

### Etapa 2 — Organização dos recursos e arquivos
- Inventariar imagens, logotipos, fontes, vídeos e demais recursos.
- Identificar arquivos duplicados, não utilizados, formatos inadequados e nomes inconsistentes.
- Avaliar otimização de imagens e do vídeo, considerando qualidade visual e tamanho.
- Aplicar o padrão definido na seção 6: CSS e JavaScript separados por responsabilidade em `assets/css/` e `assets/js/`, além de imagens em `assets/images/`.
- Migrar `assets/img/` para `assets/images/` somente depois de conferir e atualizar todas as referências.
- Manter vídeos em `assets/video/` se forem necessários e otimizá-los sem perda inaceitável de qualidade.
- Não adicionar automações de build ou workflows sem necessidade demonstrada.

**Estado:** migração de imagens e caminhos implementada; recursos preservados. Otimização de imagens/vídeo e medição de desempenho permanecem pendentes.

**Critério de conclusão integral:** recursos otimizados quando justificado, qualidade visual verificada e caminhos validados em navegador.

### Etapa 3 — Correções funcionais
- Testar e corrigir navegação, menu mobile, links internos e externos.
- Validar FAQ, formulário, montagem da mensagem e abertura do WhatsApp.
- Verificar vídeo, controles, estados e comportamento em falhas ou ausência de recursos.
- Corrigir erros de JavaScript e interações inconsistentes.

**Critério de conclusão:** funcionalidades previstas executam corretamente nos cenários testados, com erros conhecidos registrados.

### Etapa 4 — Responsividade e compatibilidade
- Avaliar layouts em larguras representativas de celular, tablet e desktop.
- Verificar ausência de cortes, sobreposições, conteúdo inacessível e rolagem horizontal indevida.
- Testar, quando houver dispositivos e ambientes disponíveis, Chrome, Safari, Edge, Firefox e Samsung Internet.
- Registrar navegador, versão, dispositivo, cenário e resultado dos testes.

**Critério de conclusão:** problemas responsivos identificados corrigidos e matriz de compatibilidade preenchida. Não declarar suporte a ambientes que não tenham sido testados.

### Etapa 5 — Acessibilidade e experiência de uso
- Revisar semântica HTML, hierarquia de títulos, rótulos e nomes acessíveis.
- Validar navegação por teclado, ordem de foco e foco visível.
- Verificar contraste, legibilidade, mensagens de formulário e alternativas para conteúdo visual.
- Respeitar prefers-reduced-motion e evitar interações que dependam exclusivamente de movimento ou ponteiro.

**Critério de conclusão:** checklist de acessibilidade executado, problemas relevantes corrigidos e limitações restantes documentadas.

### Etapa 6 — Desempenho e otimização
- Medir o estado inicial e o resultado das otimizações com ferramentas apropriadas, como Lighthouse ou PageSpeed Insights.
- Avaliar peso e dimensões de imagens, fontes, vídeo, CSS e JavaScript.
- Otimizar carregamento e recursos sem degradar a experiência ou a qualidade visual.
- Registrar métricas antes/depois e condições da medição.

**Critério de conclusão:** medições registradas, gargalos prioritários tratados e eventuais limitações justificadas. Não prometer pontuações ou ganhos antes da medição.

### Etapa 7 — SEO local, metadados e segurança
- Revisar title, description, canonical quando aplicável, Open Graph e metadados de compartilhamento.
- Avaliar dados estruturados adequados ao negócio, sem inserir informações não confirmadas.
- Verificar indexação, robots.txt e sitemap.xml conforme a configuração real do GitHub Pages.
- Conferir consistência de nome comercial, área de atendimento, canais e informações públicas.
- Revisar privacidade do formulário e dos links externos; não expor segredos ou dados pessoais.

**Critério de conclusão:** itens aplicáveis implementados e validados; informações comerciais confirmadas; dados estruturados e indexação revisados.

### Etapa 8 — Auditoria final e publicação
- Executar testes de regressão do site completo após as etapas anteriores.
- Revisar funcionamento, responsividade, acessibilidade, desempenho, SEO e links.
- Conferir documentação, CHANGELOG, README e diferenças em relação à branch principal.
- Preparar Pull Request com resumo, evidências, testes executados e limitações conhecidas.
- Integrar à branch principal e publicar somente após revisão e autorização expressa do responsável.

**Critério de conclusão:** auditoria final documentada, Pull Request revisado e integração/publicação autorizadas.

### Método obrigatório de execução por etapa
Cada etapa seguirá este ciclo:
1. **Diagnóstico:** examinar o estado real e registrar evidências.
2. **Planejamento:** definir alterações, riscos, arquivos envolvidos e critérios de aceite.
3. **Implementação:** trabalhar em branch específica, sem editar diretamente a branch principal.
4. **Validação:** executar testes proporcionais às mudanças e registrar resultados reais.
5. **Documentação:** atualizar este documento e os documentos técnicos/históricos afetados.
6. **Revisão e autorização:** apresentar o diff e os resultados ao responsável; não avançar para integração ou publicação sem autorização.

Uma etapa pode gerar correções adicionais se os testes revelarem problemas relacionados. Nesse caso, o escopo adicional deve ser explicado e registrado antes de ser executado. A conclusão de uma etapa não significa aprovação automática da seguinte.

### Ordem e estado do plano
| Etapa | Descrição | Estado |
|---|---|---|
| 1 | Consolidação e organização do código | Implementação concluída; testes em navegadores pendentes |
| 2 | Organização dos recursos e arquivos | Implementação concluída; otimização de mídia pendente |
| 3 | Correções funcionais | Planejada |
| 4 | Responsividade e compatibilidade | Planejada |
| 5 | Acessibilidade e experiência de uso | Planejada |
| 6 | Desempenho e otimização | Planejada |
| 7 | SEO local, metadados e segurança | Planejada |
| 8 | Auditoria final e publicação | Planejada |

## 10. Governança
1. Auditar antes de alterar.
2. Criar branch específica para cada etapa ou conjunto isolado de alterações.
3. Preservar a branch principal main.
4. Registrar decisões que alterem escopo ou arquitetura.
5. Separar documentação, correções funcionais e mudanças visuais.
6. Validar diff e testes antes do Pull Request.
7. Não integrar nem publicar definitivamente sem revisão e autorização do responsável.
8. Não declarar testes, compatibilidade, acessibilidade ou ganhos de desempenho sem evidências de execução.

## 11. Estado inicial e pendências
- Inventário registrado em historico/AUDITORIA-INICIAL.md.
- HTML contém CSS e JavaScript incorporados.
- Existem assets/css/style.css e assets/js/script.js não referenciados pelo HTML atual; aparentam ser versões anteriores.
- A arquitetura-alvo foi refinada para separar CSS e JavaScript por responsabilidade, inspirada na organização da Barbearia; a extração e criação dos módulos dependem do inventário da Etapa 1.
- A estrutura-alvo aprovada para planejamento usa assets/css/, assets/js/ e assets/images/, mas a migração ainda não foi executada.
- Na branch principal consultada não foram encontrados docs/, CHANGELOG.md, robots.txt ou sitemap.xml.
- README precisa ser alinhado ao código efetivamente carregado.
- Testes reais de navegadores, dispositivos, acessibilidade, desempenho e SEO ainda precisam ser executados.
- As oito etapas de correção estão planejadas; nenhuma etapa técnica de correção foi declarada concluída por este planejamento.

## 12. Aprovação
Aprovar objetivo, posicionamento, escopo, stack, estrutura documental, plano de oito etapas, fluxo de desenvolvimento e critérios de validação. Mudanças posteriores de escopo devem ser registradas antes da implementação.

A aprovação deste documento define a direção do trabalho, mas cada etapa deve respeitar o método de execução e os critérios de aceite aqui descritos. A integração na branch principal e a publicação permanecem sujeitas à autorização expressa do responsável.

## 13. Manutenção
Atualizar este documento quando houver mudança relevante de objetivo, escopo, stack, arquitetura, plano, publicação ou operação comercial. Resultados detalhados de testes permanecem nos documentos específicos.


## 14. Registro da reorganização estrutural — 15/12/2026

O CSS ativo foi separado em tokens/cores, estilos-base e responsividade. O JavaScript foi dividido em inicialização, navegação, comparador antes/depois, construtor de orçamento, FAQ e atualização do rodapé. O HTML passou a carregar folhas externas e módulos ES. As imagens foram movidas para `assets/images/`, com atualização das referências. Os arquivos CSS/JS externos anteriores foram preservados em `assets/legacy/`, sem serem carregados.

**Validação estática:** referências, estrutura e composição dos módulos inspecionadas. **Pendente:** testes em navegadores/dispositivos reais, console, acessibilidade automatizada e desempenho. A implementação estrutural não representa conclusão das oito etapas de auditoria.


## 14. Registro da reorganização estrutural — 15/12/2026

O CSS ativo foi separado em tokens/cores, estilos-base e responsividade. O JavaScript foi dividido em inicialização, navegação, comparador antes/depois, construtor de orçamento, FAQ e atualização do rodapé. O HTML passou a carregar folhas externas e módulos ES. As imagens foram movidas para `assets/images/`, com atualização das referências. Os arquivos CSS/JS externos anteriores foram preservados em `assets/legacy/`, sem serem carregados.

**Validação estática:** referências, estrutura e composição dos módulos inspecionadas. **Pendente:** testes em navegadores/dispositivos reais, console, acessibilidade automatizada e desempenho. A implementação estrutural não representa conclusão das oito etapas de auditoria.
