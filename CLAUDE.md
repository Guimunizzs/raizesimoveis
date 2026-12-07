# Site institucional: Raízes Imóveis

Site de uma página feito com a skill **site-institucional**. Este arquivo guarda o que é específico DESTE cliente. As regras gerais (design, animações, SEO, ética) estão na skill. Se a skill não estiver disponível, siga o que está aqui e o padrão do código existente.

## Stack
- HTML + CSS + JS puros. Sem framework, sem build.
- `index.html` conteúdo e SEO · `css/style.css` visual (cores no `:root`, modelos no fim) · `css/efeitos.css` + `js/efeitos.js` efeitos · `js/main.js` movimento base · `assets/img/` imagens.
- **Modelo:** Corporativo (`corporativo`) · **Nicho:** imobiliaria
- **Seções (ordem):** hero-g-aurora, faixa, servicos, como-funciona, diferenciais, contato, faq, cta
- Para trocar modelo/seções: editar o `cliente.json` e remontar com `novo_site.py --forcar` (ATENÇÃO: perde os textos já escritos; prefira mover/copiar seções à mão a partir de `assets/template/secoes/` da skill).
- Ver localmente: `python3 -m http.server 8000` → http://localhost:8000
- Publicação: Vercel (pasta inteira, sem configuração de build). `vercel.json` já define cache.

## Textos (copy.md)
- Todos os textos do site ficam no `copy.md` (gerar com `python3 <skill>/scripts/copy_md.py extrair .`). O cliente aprova lá (`Status: APROVADO`).
- Pedido de mudança de texto: editar o `copy.md` e rodar `copy_md.py aplicar .`, depois `copy_md.py checar .`. Não editar texto direto no HTML sem atualizar o copy.md.

## Design system
- Se existir `design-system/`, é o manual da marca deste cliente (cores, fontes, componentes, voz). Gerar/atualizar: `python3 <skill>/scripts/design_system.py montar --site .`. Toda peça nova parte dele.

## Cliente
- **Nome:** Raízes Imóveis
- **Atividade / registro:** Imobiliária · CRECI 00000-J
- **Especialidade:** Compra, venda e locação
- **Cidade:** Cerquilho · SP
- **Público real:** Famílias de Cerquilho e região procurando a primeira casa ou trocando de imóvel; proprietários que querem vender ou alugar.
- **Promessa (H1):** Seu próximo endereço em Cerquilho.
- **Tom de voz:** Próximo e confiável, sem pressão de venda. Usar 'você'.
- **WhatsApp:** 5515999999999 · **Instagram:** @raizesimoveis
- **Domínio:** https://raizes-imoveis.vercel.app
- **Estilo de banner:** hero-g-aurora

## Cores (da logo)
- `--accent: #1F6B4F`
- `--accent-2: #3E9A74`
- `--accent-3: #164E3A`
- `--accent-ink: #FFFFFF`
- `--accent-soft: #DDEFE6`
- `--accent-glow: rgba(31,107,79,.22)`
- `--bg: #F5F3EE`

## Fotos (assets/img/)
| Arquivo | Conteúdo | Proporção |
|---|---|---|
| `hero.jpg` | foto principal (vertical 4:5 no split; horizontal nos banners de fundo) | conforme banner |
| `sobre.jpg` / `extra.jpg` | pessoa/equipe trabalhando / complementar | 4:5 / 1:1 |
| `local.jpg` | fachada ou espaço | 16:10 |
| `servico-N.jpg`, `galeria-N.jpg`, `projeto-N.jpg`, `etapa-N.jpg`, `equipe-N.jpg` | usadas pelas seções do modelo | ver data-label no HTML |
| `og-image.jpg` | prévia de compartilhamento | 1200×630 |
| `logo.png` / `favicon.png` | logo transparente / ícone | — |

Nomes exatos, minúsculas (o Vercel diferencia maiúsculas). Ao trocar a extensão (ex.: .webp), atualizar o `src` no HTML.

## Pendências
Rodar `grep -n "TROCAR\|{{" index.html` para listar. Antes de publicar, não pode sobrar nenhuma.

- [ ] Registro profissional / CNPJ / CRECI real (quando o setor exige)
- [ ] Textos do Sobre (história real)
- [ ] Números, logos de clientes e planos: só reais, ou remover a seção
- [ ] Depoimentos reais e autorizados, ou remover a seção
- [ ] Iframe do Google Maps
- [ ] FAQ confirmado pelo cliente → depois adicionar JSON-LD FAQPage
- [ ] copy.md aprovado pelo cliente
- [ ] og-image.jpg
- [ ] Domínio definitivo em: canonical, og:url, og:image, JSON-LD, robots.txt, sitemap.xml

## Histórico de decisões
- dezembro de 2026: site criado.
