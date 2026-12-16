# Estrutura do Projeto — Esytech CELL

**Versão:** 0.2 — reorganização implementada  
**Data:** 15/12/2026

## 1. Estrutura atual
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
│       ├── style-previous.css
│       └── script-previous.js
└── docs/
    ├── index.md
    ├── DOCUMENTO-MESTRE.md
    ├── ARQUITETURA.md
    ├── ESTRUTURA-DO-PROJETO.md
    ├── GUIA-DE-MANUTENCAO.md
    ├── PUBLICACAO-E-HOSPEDAGEM.md
    ├── TESTES-E-VALIDACAO.md
    ├── decisoes/
    └── historico/
```

## 2. Responsabilidades
- `colors.css`: tokens e variáveis.
- `style.css`: estilos gerais e seções.
- `responsive.css`: breakpoints e preferências de movimento/impressão.
- `main.js`: inicializador.
- `navigation.js`: menu e navegação.
- `comparison.js`: comparador visual.
- `quote-builder.js`: orçamento, WhatsApp e cópia.
- `faq.js`: FAQ.
- `footer.js`: ano do rodapé.
- `assets/images/`: imagens.
- `assets/video/`: vídeo.
- `assets/legacy/`: versões anteriores preservadas, não carregadas.

## 3. Regras
Manter uma responsabilidade principal por arquivo, carregar CSS na ordem cores/estilos-base/responsividade e importar módulos a partir de `main.js`. Não criar arquivos vazios ou módulos sem necessidade. Ao mover recursos, atualizar referências e validar todos os caminhos. Não remover o legado sem decisão documentada.

## 4. Mídia
As imagens foram movidas sem recompressão e preservadas. O vídeo existente também foi mantido sem alteração. A otimização é uma atividade separada, condicionada à avaliação de qualidade e desempenho.
