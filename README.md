# Lumina Essence

Lumina Essence e um ecommerce frontend construído com React, Vite e TypeScript. O projeto atualmente entrega vitrine de produtos, filtros por categoria, carrinho, checkout Pix simulado, assistente virtual e um modulo administrador inicial da loja, preparando a base para evoluir para uma arquitetura multi-lojas.

## Stack atual
- React 19
- Vite 6
- TypeScript
- @google/genai para o assistente virtual

## Estado atual do produto
- Catalogo de produtos com filtros por categoria
- Carrinho lateral com ajuste de quantidade
- Checkout com geracao de Pix simulada
- Chat de apoio para recomendacao de produtos
- Base inicial de dados tipados para multi-lojas
- Dashboard administrador da loja com metricas e visao operacional
- Controle inicial de estoque por produto dentro do contexto da loja
- Area administrativa de produtos com SKU, status, detalhes e estoque
- Editor de produto com suporte de 1 a 5 imagens por item
- Fluxo local de criar, editar e excluir produtos no modulo admin
- Dashboard e produtos ligados ao mesmo estado local do painel
- Configuracoes da loja tambem ligadas ao mesmo estado local compartilhado
- Componentes de confirmacao e mensagens de sucesso para acoes administrativas
- Area de configuracoes da loja com dados principais, endereco, branding e chave Pix
- Documentacao inicial para o cadastro self-service da chave Pix por loja

## Estrutura inicial da base
- `App.tsx`: alternancia entre vitrine e painel administrador
- `components/Storefront.tsx`: vitrine, filtros, carrinho e fluxo principal
- `components/admin/AdminDashboard.tsx`: modulo administrador com secoes internas e estado compartilhado
- `components/admin/ProductInventoryAdmin.tsx`: visao de produtos, estoque e edicao
- `components/admin/StoreSettings.tsx`: configuracoes da loja, branding e chave Pix
- `components/admin/ConfirmDialog.tsx`: confirmacao de acoes sensiveis
- `components/admin/ToastMessage.tsx`: feedback visual de sucesso e informacao
- `Chat.tsx`: assistente virtual
- `PixCheckout.tsx`: fluxo de checkout Pix
- `data/stores.ts`: mock de lojas
- `data/categories.ts`: mock de categorias por loja
- `data/products.ts`: mock de produtos com relacao de categoria, estoque e galeria
- `data/customers.ts`: mock de clientes da loja
- `data/orders.ts`: mock de pedidos da loja
- `lib/admin.ts`: calculo de indicadores do admin
- `types/commerce.ts`: contratos de dominio
- `types/ui.ts`: contratos de interface e checkout
- `plano.md`: roadmap de evolucao do projeto
- `multi-lojas.md`: referencia de arquitetura multi-loja e monetizacao futura

## Como rodar
```bash
npm install
npm run dev
```

## Variaveis de ambiente
Crie ou ajuste o arquivo `.env` com os valores necessarios:

```env
VITE_PIX_KEY="sua-chave-pix"
VITE_WHATSAPP_NUMBER="5511999999999"
VITE_GEMINI_API_KEY="sua-chave-api"
```

Observacao:
- hoje o checkout ainda usa `VITE_PIX_KEY` como configuracao manual de ambiente
- a direcao correta do projeto e migrar isso para cadastro da chave Pix pelo proprio cliente dentro do painel da loja
- depois dessa migracao, a chave Pix deixara de depender de ajuste manual do time tecnico

## Direcao de evolucao
A prioridade atual e fortalecer a base do frontend para suportar:
- multi-lojas com `storeId`
- categorias e produtos relacionados corretamente
- dashboard do lojista por loja
- controle de estoque por loja
- cadastro da chave Pix pelo proprio cliente
- painel master da plataforma
- migracao futura para API e Prisma ORM sem retrabalho de interface

Os proximos passos detalhados estao em `plano.md`.
