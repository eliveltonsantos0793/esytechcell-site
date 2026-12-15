# Decisões Técnicas — Esytech CELL

Este documento distingue decisões em vigor de propostas em avaliação.

## DEC-001 — Manter HTML5, CSS3 e JavaScript puro
**Estado:** proposta inicial alinhada ao escopo atual; aguarda aprovação do Documento Mestre.  
**Data:** 15/12/2026.

**Contexto:** site institucional estático com navegação, FAQ e encaminhamento de orçamento para WhatsApp.

**Proposta:** manter HTML5, CSS3 e JavaScript puro. Não introduzir React ou outro framework sem necessidade arquitetural demonstrável.

**Consequências:** menor complexidade de build e dependências, manutenção direta e hospedagem estática simples.

## DEC-002 — Adotar governança documental do portfólio
**Estado:** proposta implementada nesta branch documental; aguarda revisão.  
**Data:** 15/12/2026.

**Contexto:** o repositório do portfólio possui organização documental consolidada.

**Proposta:** reutilizar a organização da raiz, assets e docs, com documento-mestre, arquitetura, estrutura, manutenção, publicação, testes, decisões e histórico, adaptando o conteúdo à assistência técnica.

**Consequências:** padronização entre projetos sem copiar documentos que não se aplicam.

## DEC-003 — Não alterar código durante a etapa documental
**Estado:** em vigor nesta etapa.  
**Data:** 15/12/2026.

**Contexto:** o HTML atual contém CSS e JavaScript incorporados, enquanto arquivos externos antigos também existem.

**Decisão:** esta etapa cria documentação e registra o inventário. Extração, migração, renomeação e exclusão de arquivos ficam para etapas posteriores, após revisão e aprovação.

**Consequências:** reduz risco de regressão e mantém o site publicado inalterado durante a preparação documental.
