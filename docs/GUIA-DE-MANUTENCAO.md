# Guia de Manutenção — Esytech CELL

**Versão:** 0.1 — inicial  
**Data:** 15/12/2026

## 1. Antes de alterar
1. Consulte o Documento Mestre e os registros relevantes.
2. Confirme a branch e crie branch específica.
3. Leia o código e identifique referências ao recurso.
4. Registre o comportamento atual.
5. Evite misturar mudanças de conteúdo, visual, lógica e publicação.
6. Revise o diff antes do Pull Request.

## 2. HTML, CSS e JavaScript
- Manter HTML semântico e válido.
- Evitar estilos e scripts inline após extração aprovada.
- Não carregar simultaneamente código legado e código consolidado.
- Usar classes e IDs consistentes.
- Centralizar configurações comerciais quando a arquitetura final for aprovada.
- Não adicionar bibliotecas ou frameworks sem justificativa.

## 3. Preços e condições comerciais
Antes de atualizar valores, conferir preço à vista, preço e quantidade de parcelas, total no cartão, modelos atendidos, disponibilidade e qualidade da peça, garantia, coleta e entrega. Conferir todas as ocorrências no HTML, JavaScript, metadados e mensagens de WhatsApp. Preço de referência não é orçamento definitivo.

## 4. Imagens e vídeo
- Confirmar existência e finalidade de cada arquivo.
- Usar nomes claros e consistentes.
- Manter texto alternativo útil.
- Otimizar dimensões e formatos.
- Não remover imagens semelhantes sem comparar conteúdo e referências.
- Testar vídeo em dispositivos móveis e conexões limitadas.

## 5. Formulário e WhatsApp
Após alterações, validar campos, codificação de acentos e quebras de linha, número de destino, conteúdo da mensagem e abertura em dispositivos móveis e desktop. Oferecer alternativa de contato caso a abertura automática seja bloqueada.

O site atual prepara uma mensagem para WhatsApp; não declarar envio ou armazenamento em backend próprio.

## 6. Responsividade e acessibilidade
Verificar menu, FAQ, botões, campos, foco, contraste, zoom, teclado, leitores de tela quando possível e preferência por movimento reduzido.

## 7. Publicação
Trabalhar em branches próprias, validar a homologação e solicitar aprovação antes de integrar. Após publicação, conferir domínio, recursos, WhatsApp, vídeo e páginas públicas.

## 8. Proteção de informações
Não incluir dados pessoais de clientes, IMEI real, documentos, credenciais, tokens, senhas ou informações internas no repositório público.
