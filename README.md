# Nova Automotiva — site institucional

Site estático (HTML + CSS + JS, sem build) para a **Nova Automotiva**, autopeças em São José do Rio Pardo-SP. Criado como modelo de proposta pela [BRDev Studio](https://www.brdevstudio.com.br).

## Páginas
- `index.html` — Início (hero, categorias, diferenciais, Disque Peças, depoimentos)
- `catalogo.html` — Catálogo de peças (8 famílias + marcas)
- `a-loja.html` — A loja (sobre, horário, localização, mapa)
- `contato.html` — Contato (formulário que monta o pedido no WhatsApp + mapa)

## Recursos
- Tema claro/escuro (padrão escuro), com preferência salva no navegador
- 100% responsivo (mobile-first), animações respeitam `prefers-reduced-motion`
- Formulário de pedido que abre o WhatsApp `(19) 99236-3722` com a mensagem pronta
- Pronto para Vercel (`cleanUrls` → URLs sem `.html`)

## Rodar localmente
Abra `index.html` no navegador, ou sirva a pasta:
```bash
npx serve .
```

## Dados a confirmar com o cliente
- **Logo oficial** (o atual é um wordmark provisório em `img/favicon.svg` e no cabeçalho)
- **Horário de funcionamento** (valores atuais são sugestão)
- **Lista de marcas** em `catalogo.html` (exemplos do setor — confirmar as reais)
- **Depoimentos** na home são ilustrativos — substituir por avaliações reais
- E-mail de contato (placeholder `contato@novaautomotiva.com.br` em `site.js`)

Contatos usados (do site atual): Av. Brasil, 100 — Vila Brasil · Tel (19) 3608-4620 · WhatsApp (19) 99236-3722.
