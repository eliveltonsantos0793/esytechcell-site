# Testes e Validação — Esytech CELL

**Versão:** 0.1 — plano inicial  
**Data:** 15/12/2026

Este documento define verificações planejadas. Os itens abaixo não representam testes já executados.

## 1. Testes funcionais
- [ ] Menu abre e fecha em telas pequenas.
- [ ] Menu fecha após seleção de link.
- [ ] Menu pode ser operado por teclado.
- [ ] Destaque de navegação funciona ou degrada adequadamente.
- [ ] FAQ abre e fecha corretamente.
- [ ] Formulário prepara mensagem correta.
- [ ] WhatsApp abre com número e texto corretos.
- [ ] Acentos, símbolos e quebras de linha são preservados.
- [ ] Vídeo reproduz, pausa e exibe capa.
- [ ] Ano do rodapé é atualizado.
- [ ] Links de contato e redes sociais estão corretos.

## 2. Navegadores e dispositivos
- [ ] Chrome desktop atualizado.
- [ ] Chrome Android atualizado.
- [ ] Safari iOS atualizado.
- [ ] Safari macOS, quando disponível.
- [ ] Microsoft Edge atualizado.
- [ ] Firefox desktop atualizado.
- [ ] Firefox Android, quando disponível.
- [ ] Samsung Internet atualizado.

Testar larguras estreitas, intermediárias e desktop. Registrar versão, dispositivo, resultado e evidência.

## 3. Acessibilidade
- [ ] Navegação completa por teclado.
- [ ] Foco visível.
- [ ] Ordem de foco coerente.
- [ ] Menu comunica estado expandido/recolhido.
- [ ] FAQ comunica estado expandido/recolhido.
- [ ] Formulário tem rótulos e instruções.
- [ ] Contraste de textos e controles verificado.
- [ ] Imagens informativas possuem texto alternativo.
- [ ] Movimento reduzido respeitado.
- [ ] Zoom de 200% sem perda essencial.

## 4. Desempenho e qualidade
Ferramentas sugeridas: Lighthouse, PageSpeed Insights, WebPageTest, W3C Nu HTML Checker, WAVE ou axe DevTools e Google Rich Results Test.

Registrar URL, data, dispositivo, resultados e oportunidades. Não declarar pontuações ou Core Web Vitals sem medição.

## 5. SEO
- [ ] Título e descrição coerentes.
- [ ] Open Graph e imagem social válidos.
- [ ] Dados estruturados correspondem à operação real.
- [ ] Links e URLs canônicas verificados.
- [ ] robots.txt e sitemap.xml validados antes de publicar.
- [ ] Informações locais e canais de contato consistentes.

## 6. Critérios de aceite
Concluir uma etapa somente após executar testes aplicáveis, corrigir falhas críticas ou registrar aceite explícito, revisar diff, atualizar documentação e changelog e obter aprovação do responsável.
