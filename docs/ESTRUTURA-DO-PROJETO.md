# Estrutura do Projeto — Esytech CELL

**Versão:** 0.1 — inventário inicial  
**Data:** 15/12/2026  
**Branch examinada:** main

## 1. Estrutura atual observada
- README.md
- index.html
- assets/css/style.css
- assets/js/script.js
- assets/img/ com fotos e logo
- assets/video/antes-depois.mp4

Esta lista representa o inventário da branch main consultada em 15/12/2026, não a estrutura-alvo.

## 2. Responsabilidade e estado
| Caminho | Estado observado |
|---|---|
| index.html | Página principal; contém conteúdo, CSS e JavaScript incorporados |
| assets/css/style.css | Existe, mas não é referenciado pelo HTML atual; provável versão anterior |
| assets/js/script.js | Existe, mas não é referenciado pelo HTML atual; provável versão anterior |
| assets/img/ | Imagens referenciadas pelo HTML e metadados |
| assets/video/antes-depois.mp4 | Vídeo referenciado pela seção de demonstração |
| README.md | Documentação resumida que precisa ser alinhada ao código atual |

## 3. Estrutura documental-alvo
- README.md
- CHANGELOG.md
- index.html
- robots.txt — criar após validar domínio e regras.
- sitemap.xml — criar após validar URLs públicas.
- assets/css/style.css
- assets/js/script.js
- assets/images/ — migração de img a avaliar.
- assets/video/
- docs/index.md
- docs/DOCUMENTO-MESTRE.md
- docs/ARQUITETURA.md
- docs/ESTRUTURA-DO-PROJETO.md
- docs/GUIA-DE-MANUTENCAO.md
- docs/PUBLICACAO-E-HOSPEDAGEM.md
- docs/TESTES-E-VALIDACAO.md
- docs/decisoes/DECISOES-TECNICAS.md
- docs/historico/AUDITORIA-INICIAL.md

## 4. Regras para reorganização
- Não excluir CSS e JavaScript externos antes de comparar seu conteúdo e histórico.
- Não conectá-los ao HTML até consolidar a implementação atual.
- Ao extrair CSS e JavaScript, preservar ordem de carregamento e comportamento.
- Ao renomear assets/img para assets/images, atualizar referências em HTML, CSS, metadados e documentação.
- Preservar mídia até verificar uso e duplicidade.
- Atualizar este documento após mudanças estruturais integradas.

Nomes semelhantes ou hashes iguais não são motivo suficiente, isoladamente, para excluir arquivos.
