# Testes e Validação — Esytech CELL

**Versão:** 0.2 — validação estrutural registrada  
**Data:** 15/12/2026

Este documento distingue verificações estáticas realizadas de testes que ainda precisam ser executados em navegador ou dispositivo real.

## 1. Verificações estáticas realizadas
- [x] CSS inline substituído por folhas externas.
- [x] JavaScript inline substituído pelo módulo principal.
- [x] Importações locais dos módulos conferidas na composição.
- [x] Referências de imagens atualizadas para `assets/images/` no HTML e metadados.
- [x] Arquivos externos antigos preservados em `assets/legacy/` e não carregados.
- [x] Vídeo preservado no caminho original.

## 2. Testes funcionais pendentes
- [ ] Menu móvel abre/fecha e fecha após navegação.
- [ ] Comparador antes/depois funciona por controle e ponteiro.
- [ ] Formulário atualiza resumo e mensagem.
- [ ] Número e texto do WhatsApp conferidos no destino.
- [ ] Copiar mensagem funciona com Clipboard API e fallback.
- [ ] FAQ abre/fecha e atualiza aria-expanded.
- [ ] Ano do rodapé é atualizado.
- [ ] Vídeo reproduz e exibe capa.

## 3. Navegadores e dispositivos pendentes
- [ ] Chrome desktop e Android.
- [ ] Safari iOS/macOS, conforme disponibilidade.
- [ ] Edge.
- [ ] Firefox.
- [ ] Samsung Internet.

Registrar versão, dispositivo, cenário e resultado. Não declarar compatibilidade antes dos testes.

## 4. Acessibilidade e desempenho pendentes
- [ ] Navegação por teclado, foco, rótulos, contraste e zoom.
- [ ] prefers-reduced-motion.
- [ ] Validação HTML e auditoria com axe/WAVE.
- [ ] Lighthouse/PageSpeed e registro de métricas.
- [ ] Avaliação de otimização de imagens e vídeo.

## 5. SEO e publicação pendentes
- [ ] Conferir canonical, Open Graph e dados estruturados.
- [ ] Avaliar robots.txt e sitemap.xml após confirmar política de indexação.
- [ ] Após o merge, conferir o deploy e os recursos na URL pública.

**Limite:** a verificação estática não equivale a teste funcional em navegador. A reorganização estrutural não conclui todas as oito etapas de auditoria.
