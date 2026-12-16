# Decisões Técnicas — Esytech CELL

## DEC-001 — Manter HTML5, CSS3 e JavaScript puro
**Estado:** em vigor.  
**Data:** 15/12/2026.

**Decisão:** manter o site institucional estático em tecnologias nativas, sem React ou bundler, salvo justificativa técnica e aprovação documentadas.

## DEC-002 — Organização documental e de recursos
**Estado:** em vigor.  
**Decisão:** adotar a raiz/assets/docs do padrão do portfólio e a separação funcional de CSS/JS observada na Barbearia, adaptando os módulos ao escopo real.

## DEC-003 — Preservar arquivos legados
**Estado:** implementada.  
**Decisão:** preservar os antigos arquivos externos em `assets/legacy/`, sem carregá-los junto com a implementação ativa.

## DEC-004 — JavaScript modular nativo
**Estado:** implementada.  
**Decisão:** usar módulos ES, com `main.js` como ponto de entrada e módulos específicos para navegação, comparador, orçamento, FAQ e rodapé.

## DEC-005 — Otimização de mídia como etapa separada
**Estado:** pendente.  
**Decisão:** manter imagens e vídeo sem recompressão nesta migração. Otimizar somente após comparar qualidade, dimensões, peso e compatibilidade.
