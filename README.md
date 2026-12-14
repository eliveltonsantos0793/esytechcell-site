# Site Esytech CELL

Site institucional da Esytech CELL (assistência técnica em celulares, Tijucas - SC),
construído apenas com **HTML5, CSS3 e JavaScript**, no mesmo estilo visual do site
da ES Tecnologia (eliveltonsantos.com.br): tema escuro, tipografia Space Grotesk +
DM Sans e seções numeradas.

## Estrutura

```
index.html                  Página única com todas as seções
assets/
  css/style.css             Estilos (responsivo, menu mobile, animações)
  js/script.js              Menu, FAQ, animações e formulário -> WhatsApp
  img/logo.jpg              Logo oficial (corrigida)
  img/video-capa.jpg        Capa do vídeo antes/depois
  video/antes-depois.mp4    Vídeo do serviço (Galaxy A10)
```

## Seções

Início · Sobre · Serviços · Como funciona · Antes e depois (vídeo) ·
Preços (referência Galaxy A10) · Dúvidas frequentes · Contato

O formulário de orçamento monta a mensagem e abre o WhatsApp (48) 99930-1549.
Nenhum dado é salvo pelo site.

## Como publicar

1. Suba todos os arquivos para a pasta pública da hospedagem (ex.: `public_html` na Hostinger).
2. O `index.html` deve ficar na raiz do domínio.
3. Pronto — não precisa de banco de dados nem de instalação.

## Para editar

- Preços de referência: seção `#precos` no `index.html`.
- Número do WhatsApp: constante `WHATSAPP_NUMBER` em `assets/js/script.js`
  e nos links `wa.me` do `index.html`.
- Horários e textos: seções `#contato` e `#duvidas` no `index.html`.
