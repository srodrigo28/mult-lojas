# Multi-loja em uma unica base de dados

## Visao geral
O modelo multi-loja permite que varias lojas usem a mesma aplicacao e o mesmo banco de dados, mas com isolamento logico entre os registros. Em vez de criar um banco por loja, usamos uma unica base e identificamos cada registro com um campo como `storeId`.

Na pratica:
- uma loja cadastra seus produtos
- outra loja cadastra seus proprios produtos
- ambas usam o mesmo sistema
- os dados ficam separados pelo `storeId`
- o sistema pode crescer com mais lojas sem duplicar a estrutura tecnica

Esse modelo e o caminho mais natural para transformar o projeto em uma plataforma que, no futuro, pode ser vendida como servico.

## Ideia principal
Toda entidade que pertence a uma loja precisa saber a qual loja pertence.

Exemplos:
- categoria pertence a uma loja
- produto pertence a uma loja
- pedido pertence a uma loja
- cliente pode pertencer ao contexto de uma loja
- configuracoes de checkout e Pix pertencem a uma loja

Por isso, o `storeId` vira uma das colunas mais importantes do projeto.

## Como funciona o isolamento
Imagine uma tabela de produtos:

| id | storeId | nome | preco |
|---|---|---|---|
| 1 | loja-a | Hidratante X | 59.90 |
| 2 | loja-b | Perfume Y | 199.90 |
| 3 | loja-a | Serum Z | 89.90 |

Quando o usuario entra na loja A, o sistema deve buscar apenas:
- produtos com `storeId = loja-a`

Quando entra na loja B, deve buscar apenas:
- produtos com `storeId = loja-b`

Isso vale para praticamente tudo no sistema.

## Formas de identificar a loja
Existem tres formas comuns de descobrir qual loja esta ativa:

### 1. Subdominio
Exemplo:
- `loja1.seusistema.com`
- `loja2.seusistema.com`

Vantagens:
- boa experiencia para cada lojista
- separacao visual forte
- melhor para SaaS no futuro

### 2. Slug na rota
Exemplo:
- `seusistema.com/loja/lumina-essence`
- `seusistema.com/loja/bella-aroma`

Vantagens:
- mais simples de implementar no inicio
- funciona bem para MVP

### 3. Parametro interno ou sessao
Exemplo:
- painel admin escolhe a loja ativa e o sistema troca o contexto

Vantagens:
- util para administradores da plataforma
- bom para area master

## Recomendacao para este projeto
Para o inicio:
- usar `slug` da loja no frontend e no painel
- usar `storeId` no banco como identificador interno

Exemplo:
- `store.id = clx8abc123`
- `store.slug = lumina-essence`

Assim o sistema trabalha com identificador tecnico por dentro e URL amigavel por fora.

## Entidades principais

### Store
Representa a loja.

Campos sugeridos:
- `id`
- `slug`
- `name`
- `description`
- `status`
- `ownerName`
- `email`
- `phone`
- `pixKey`
- `pixKeyType`
- `logoUrl`
- `primaryColor`
- `secondaryColor`
- `createdAt`
- `updatedAt`

Observacao importante:
- a `pixKey` precisa ser cadastrada e atualizada pelo proprio cliente no painel da loja
- no estado atual do projeto isso ainda e manual, mas a meta correta e tornar esse cadastro self-service

### Address
Endereco da loja.

Campos sugeridos:
- `id`
- `storeId`
- `zipCode`
- `street`
- `number`
- `neighborhood`
- `city`
- `state`
- `complement`

### Category
Categoria da loja.

Campos sugeridos:
- `id`
- `storeId`
- `name`
- `description`
- `status`
- `createdAt`

Regra importante:
- uma categoria de uma loja nao pode ser usada por produto de outra loja

### Product
Produto da loja.

Campos sugeridos:
- `id`
- `storeId`
- `categoryId`
- `name`
- `description`
- `price`
- `stock`
- `sku`
- `imageUrl`
- `status`
- `createdAt`
- `updatedAt`

Regra importante:
- produto sempre deve ter categoria valida da mesma loja

### Customer
Cliente que compra na loja.

Campos sugeridos:
- `id`
- `storeId`
- `name`
- `email`
- `cpf`
- `phone`
- `createdAt`

### Order
Pedido realizado na loja.

Campos sugeridos:
- `id`
- `storeId`
- `customerId`
- `status`
- `subtotal`
- `discount`
- `total`
- `paymentStatus`
- `createdAt`

### OrderItem
Itens do pedido.

Campos sugeridos:
- `id`
- `orderId`
- `productId`
- `productNameSnapshot`
- `unitPrice`
- `quantity`
- `total`

### Payment
Pagamento do pedido.

Campos sugeridos:
- `id`
- `storeId`
- `orderId`
- `method`
- `provider`
- `transactionId`
- `status`
- `amount`
- `paidAt`

### StoreUser
Usuarios que administram a loja.

Campos sugeridos:
- `id`
- `storeId`
- `name`
- `email`
- `passwordHash`
- `role`
- `status`

Perfis comuns:
- `owner`
- `manager`
- `operator`

### PlatformUser
Usuario administrador da plataforma.

Esse usuario nao administra apenas uma loja. Ele administra o sistema inteiro.

Campos sugeridos:
- `id`
- `name`
- `email`
- `passwordHash`
- `role`
- `status`

Perfis comuns:
- `super_admin`
- `support`
- `finance`

## Dois niveis de administracao
Para o projeto crescer bem, e importante separar dois paineis.

### 1. Painel da loja
E o painel do lojista.

Objetivo:
- cadastrar categorias
- cadastrar produtos
- acompanhar pedidos
- ver metricas da propria loja
- configurar dados da loja
- cadastrar e atualizar a propria chave Pix
- gerenciar equipe da loja

Esse painel enxerga apenas dados da loja atual.

### 2. Painel da plataforma
E o painel do dono do sistema.

Objetivo:
- cadastrar e aprovar novas lojas
- bloquear ou ativar lojas
- acompanhar faturamento geral da plataforma
- ver quantidade de lojas ativas
- oferecer suporte
- acompanhar planos e cobranca
- monetizar futuramente

Esse painel enxerga todas as lojas.

## Fluxo real de uma loja

### Etapa 1. Cadastro da loja
A loja entra no sistema com:
- nome do responsavel
- nome da loja
- telefone
- email
- endereco
- cep via ViaCEP
- chave Pix cadastrada pelo proprio cliente
- tipo da chave Pix
- slug

### Etapa 2. Configuracao inicial
Depois do cadastro, a loja configura:
- identidade visual
- categorias
- produtos
- estoque
- contatos
- dados de recebimento Pix

### Etapa 3. Publicacao
A loja passa a ter uma vitrine propria.

### Etapa 4. Operacao diaria
No dia a dia, a loja usa o painel para:
- cadastrar produto
- editar produto
- inativar produto
- acompanhar pedidos
- confirmar pagamento
- separar pedidos por status
- atualizar a chave Pix se necessario

### Etapa 5. Analise
A loja acompanha indicadores como:
- total de produtos cadastrados
- total de categorias
- total de pedidos
- pedidos pagos
- pedidos pendentes
- faturamento bruto
- ticket medio
- clientes cadastrados
- produtos mais vendidos

## Dashboard da loja
O modulo administrador da loja deve ter pelo menos estes cards:
- total de produtos cadastrados
- total de categorias
- total de pedidos
- pedidos pagos
- pedidos pendentes
- faturamento total
- faturamento do mes
- ticket medio
- clientes cadastrados

E tambem listas uteis:
- ultimos pedidos
- produtos com estoque baixo
- produtos mais vendidos
- categorias com mais vendas
- status da configuracao da chave Pix

## Dashboard da plataforma
O painel master deve mostrar:
- total de lojas cadastradas
- lojas ativas
- lojas bloqueadas
- total de pedidos na plataforma
- faturamento total da plataforma
- MRR se houver assinatura mensal
- lojas com mais vendas
- lojas inativas
- lojas em periodo de teste
- lojas sem chave Pix configurada

Esse painel e o inicio do modulo de monetizacao.

## Monetizacao futura
Se o projeto virar plataforma, algumas opcoes sao:

### 1. Assinatura mensal
Cada loja paga um plano:
- basico
- profissional
- premium

### 2. Taxa por pedido
A plataforma cobra uma taxa fixa ou percentual por venda.

### 3. Recursos premium
Exemplos:
- dominio personalizado
- relatorios avancados
- integracao com WhatsApp
- automacao de marketing
- multiusuarios
- dashboards avancados

### 4. White label
Oferecer o sistema com personalizacao para marcas ou agencias.

## Entidades extras para monetizacao
Quando chegar esse momento, entram novas entidades.

### Plan
- `id`
- `name`
- `price`
- `billingCycle`
- `status`

### Subscription
- `id`
- `storeId`
- `planId`
- `status`
- `startsAt`
- `endsAt`
- `trialEndsAt`

### Invoice
- `id`
- `storeId`
- `subscriptionId`
- `amount`
- `status`
- `dueDate`
- `paidAt`

## Regras essenciais desde o inicio
Mesmo antes da monetizacao, precisamos seguir estas regras:
- toda entidade da loja deve ter `storeId` quando fizer sentido
- toda busca deve filtrar pelo contexto da loja
- toda criacao de categoria e produto deve validar o `storeId`
- a chave Pix deve pertencer a loja correta e ser editavel pelo proprio cliente
- o painel da loja nao pode acessar dados de outra loja
- o painel da plataforma deve ser separado do painel do lojista

## Exemplo de fluxo tecnico
Quando uma loja acessa a vitrine:
1. o sistema identifica o `slug`
2. busca a loja pelo `slug`
3. recupera o `storeId`
4. carrega categorias da loja
5. carrega produtos da loja
6. carrega a configuracao Pix da loja
7. ao comprar, grava pedido com `storeId`
8. o painel depois mostra metricas filtradas por `storeId`

## Exemplo de consultas importantes
No futuro, o modulo admin vai depender de consultas parecidas com estas:
- total de produtos da loja
- total de pedidos da loja
- soma de faturamento da loja
- pedidos do dia
- produtos sem estoque
- quantidade de clientes ativos
- status da chave Pix configurada

No painel master:
- total de lojas ativas
- faturamento somado de todas as lojas
- quantidade de pedidos por loja
- lojas com plano vencido
- lojas sem configuracao Pix

## Estrutura recomendada para o backend
Pensando em MVC com Prisma:
- `modules/stores`
- `modules/categories`
- `modules/products`
- `modules/orders`
- `modules/payments`
- `modules/admin`
- `modules/platform`
- `modules/subscriptions`

Dentro de cada modulo:
- controller
- service
- repository
- dto
- validator
- mapper

## Ordem recomendada de implementacao

### Fase 1
- estruturar entidades base
- garantir `storeId` nas entidades principais
- separar painel loja e painel plataforma no planejamento

### Fase 2
- criar cadastro de loja
- criar cadastro de categoria
- criar cadastro de produto
- criar cadastro self-service da chave Pix da loja
- listar produtos e categorias por loja

### Fase 3
- criar pedidos e itens do pedido
- criar dashboard da loja
- exibir metricas basicas

### Fase 4
- criar painel master da plataforma
- gerenciar lojas
- ativar, bloquear e acompanhar desempenho
- acompanhar lojas sem Pix configurado

### Fase 5
- adicionar planos, assinaturas e cobranca
- iniciar monetizacao

## Decisao recomendada para este projeto
Se quisermos crescer com organizacao, a melhor linha e:
- frontend preparado para multi-lojas desde agora
- backend unico com uma base unica
- isolamento logico por `storeId`
- painel do lojista separado do painel da plataforma
- configuracao da chave Pix dentro do contexto da propria loja
- estrutura pronta para monetizacao futura

## Resumo executivo
O sistema multi-loja em base unica funciona bem quando:
- a loja e identificada claramente
- o `storeId` esta presente nas entidades corretas
- as consultas respeitam o contexto da loja
- o painel do lojista e separado do painel da plataforma
- a chave Pix pode ser configurada pelo proprio cliente
- a administracao central da plataforma existe desde o desenho inicial

Sem isso, o sistema cresce confuso. Com isso, ele pode evoluir de loja unica para plataforma vendavel.

## Proximo passo pratico
Depois deste documento, os proximos passos mais importantes sao:
1. modelar no frontend e no backend as entidades `Store`, `Category`, `Product`, `Order` e `StoreUser`
2. criar o fluxo de cadastro de loja com cadastro de chave Pix
3. criar o modulo admin da loja com dashboard inicial
4. desenhar o painel master para gestao das lojas
