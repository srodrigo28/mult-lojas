# Plano da API com Python Flask

## Objetivo
Criar uma API backend com Python Flask seguindo arquitetura MVC, separacao por modulos e preparacao completa para multi-lojas em uma unica base de dados.

A meta nao e apenas expor rotas. A meta e construir uma base organizada para:
- lojas
- categorias
- produtos
- estoque
- pedidos
- pagamentos
- usuarios
- painel do lojista
- painel master da plataforma

## Stack recomendada
- Python 3.12+
- Flask
- Flask Blueprint para separar modulos
- SQLAlchemy ou Flask-SQLAlchemy
- Marshmallow ou Pydantic para validacao e serializacao
- Flask-Migrate com Alembic
- PostgreSQL
- python-dotenv
- JWT para autenticacao
- pytest para testes

## Principios da arquitetura
A API deve nascer com estas regras:
- multi-loja desde o inicio
- isolamento logico por `store_id`
- separacao clara entre controller, service, repository e schema
- modulos independentes por dominio
- validacao de entrada antes de chegar na regra de negocio
- regras de negocio no service, nao nas rotas
- acesso a banco isolado em repository
- respostas padronizadas

## Estrutura sugerida de pastas
```text
api/
  app/
    __init__.py
    config/
      __init__.py
      settings.py
    extensions/
      __init__.py
      db.py
      jwt.py
      migrate.py
    shared/
      __init__.py
      base_model.py
      enums.py
      exceptions.py
      responses.py
      auth.py
      filters.py
      pagination.py
    modules/
      stores/
        __init__.py
        store_controller.py
        store_service.py
        store_repository.py
        store_model.py
        store_schema.py
        store_routes.py
      categories/
        __init__.py
        category_controller.py
        category_service.py
        category_repository.py
        category_model.py
        category_schema.py
        category_routes.py
      products/
        __init__.py
        product_controller.py
        product_service.py
        product_repository.py
        product_model.py
        product_schema.py
        product_routes.py
      inventory/
        __init__.py
        inventory_controller.py
        inventory_service.py
        inventory_repository.py
        inventory_model.py
        inventory_schema.py
        inventory_routes.py
      customers/
        __init__.py
        customer_controller.py
        customer_service.py
        customer_repository.py
        customer_model.py
        customer_schema.py
        customer_routes.py
      orders/
        __init__.py
        order_controller.py
        order_service.py
        order_repository.py
        order_model.py
        order_schema.py
        order_routes.py
      payments/
        __init__.py
        payment_controller.py
        payment_service.py
        payment_repository.py
        payment_model.py
        payment_schema.py
        payment_routes.py
      store_users/
        __init__.py
        store_user_controller.py
        store_user_service.py
        store_user_repository.py
        store_user_model.py
        store_user_schema.py
        store_user_routes.py
      platform/
        __init__.py
        platform_controller.py
        platform_service.py
        platform_repository.py
        platform_routes.py
      auth/
        __init__.py
        auth_controller.py
        auth_service.py
        auth_routes.py
    routes.py
  migrations/
  tests/
    unit/
    integration/
  run.py
  requirements.txt
```

## Responsabilidade de cada camada

### Controller
Responsavel por:
- receber request
- chamar schema de entrada
- acionar service
- devolver response padronizada

Nao deve conter:
- regra de negocio complexa
- query direta no banco

### Service
Responsavel por:
- regras de negocio
- validacoes de dominio
- orquestracao entre repositorios
- seguranca por contexto da loja

### Repository
Responsavel por:
- consultas ao banco
- persistencia
- filtros
- relacoes entre entidades

### Model
Responsavel por:
- estrutura da tabela
- relacoes ORM
- campos comuns

### Schema
Responsavel por:
- validacao de entrada
- serializacao de saida
- DTOs da API

## Modulos principais

### 1. Modulo `stores`
Responsavel pelo cadastro e gestao da loja.

Campos principais:
- `id`
- `slug`
- `name`
- `description`
- `status`
- `pix_key`
- `pix_key_type`
- `logo_text`
- `accent_color`
- `created_at`
- `updated_at`

Rotas iniciais:
- `POST /stores`
- `GET /stores`
- `GET /stores/<store_id>`
- `PUT /stores/<store_id>`
- `PATCH /stores/<store_id>/status`

Regras:
- slug unico
- chave Pix obrigatoria para operacao real
- loja pode ficar `draft`, `active`, `blocked`

### 2. Modulo `categories`
Responsavel por categorias por loja.

Campos principais:
- `id`
- `store_id`
- `name`
- `description`
- `status`
- `created_at`

Rotas iniciais:
- `POST /stores/<store_id>/categories`
- `GET /stores/<store_id>/categories`
- `GET /stores/<store_id>/categories/<category_id>`
- `PUT /stores/<store_id>/categories/<category_id>`
- `DELETE /stores/<store_id>/categories/<category_id>`

Regras:
- categoria sempre pertence a uma loja
- categoria nao pode ser usada por produto de outra loja
- categoria com produtos pode exigir inativacao ao inves de exclusao fisica

### 3. Modulo `products`
Responsavel pelo cadastro completo dos produtos.

Campos principais:
- `id`
- `store_id`
- `category_id`
- `name`
- `description`
- `sku`
- `price`
- `status`
- `main_image`
- `created_at`
- `updated_at`

Relacionamentos:
- produto pertence a uma categoria
- produto possui varias imagens
- produto possui estoque

Rotas iniciais:
- `POST /stores/<store_id>/products`
- `GET /stores/<store_id>/products`
- `GET /stores/<store_id>/products/<product_id>`
- `PUT /stores/<store_id>/products/<product_id>`
- `DELETE /stores/<store_id>/products/<product_id>`

Regras:
- produto deve ter categoria valida da mesma loja
- produto deve aceitar de 1 a 5 imagens
- SKU deve ser unico por loja

### 4. Modulo `inventory`
Responsavel por estoque e movimentacoes.

Campos principais:
- `id`
- `product_id`
- `store_id`
- `stock`
- `min_stock`
- `reserved_stock`
- `updated_at`

Tabela de movimentacao recomendada:
- `inventory_movements`
  - `id`
  - `store_id`
  - `product_id`
  - `type`
  - `quantity`
  - `reason`
  - `created_by`
  - `created_at`

Rotas iniciais:
- `GET /stores/<store_id>/inventory`
- `PATCH /stores/<store_id>/products/<product_id>/inventory`
- `POST /stores/<store_id>/products/<product_id>/inventory/movements`
- `GET /stores/<store_id>/products/<product_id>/inventory/movements`

Regras:
- estoque e por loja
- pedido pago deve gerar baixa de estoque
- ajuste manual precisa gerar historico
- produtos com estoque baixo devem ser detectados no backend tambem

### 5. Modulo `customers`
Responsavel por clientes da loja.

Campos principais:
- `id`
- `store_id`
- `name`
- `email`
- `cpf`
- `phone`
- `created_at`

Rotas iniciais:
- `POST /stores/<store_id>/customers`
- `GET /stores/<store_id>/customers`
- `GET /stores/<store_id>/customers/<customer_id>`

Regras:
- cliente e sempre vinculado a loja
- email pode repetir entre lojas se a regra de negocio permitir
- CPF deve ser validado

### 6. Modulo `orders`
Responsavel por pedidos e itens do pedido.

Campos principais de `orders`:
- `id`
- `store_id`
- `customer_id`
- `status`
- `payment_status`
- `subtotal`
- `discount`
- `total`
- `created_at`

Campos principais de `order_items`:
- `id`
- `order_id`
- `product_id`
- `product_name_snapshot`
- `unit_price`
- `quantity`
- `total`

Rotas iniciais:
- `POST /stores/<store_id>/orders`
- `GET /stores/<store_id>/orders`
- `GET /stores/<store_id>/orders/<order_id>`
- `PATCH /stores/<store_id>/orders/<order_id>/status`

Regras:
- pedido precisa manter snapshot do produto
- nao depender de leitura do produto atual para historico
- mudanca de status pode afetar estoque e pagamento

### 7. Modulo `payments`
Responsavel por pagamento e Pix.

Campos principais:
- `id`
- `store_id`
- `order_id`
- `method`
- `provider`
- `transaction_id`
- `status`
- `amount`
- `pix_code`
- `pix_qr_code`
- `paid_at`

Rotas iniciais:
- `POST /stores/<store_id>/payments/pix`
- `GET /stores/<store_id>/payments/<payment_id>`
- `POST /stores/<store_id>/payments/webhook`

Regras:
- chave Pix deve vir da configuracao da loja
- pagamento deve ser vinculado ao pedido e a loja correta
- webhook deve validar autenticidade do provedor

### 8. Modulo `store_users`
Responsavel por usuarios do painel da loja.

Campos principais:
- `id`
- `store_id`
- `name`
- `email`
- `password_hash`
- `role`
- `status`
- `last_login_at`

Rotas iniciais:
- `POST /stores/<store_id>/users`
- `GET /stores/<store_id>/users`
- `PATCH /stores/<store_id>/users/<user_id>`

Perfis sugeridos:
- `owner`
- `manager`
- `operator`

### 9. Modulo `auth`
Responsavel por autenticacao.

Rotas iniciais:
- `POST /auth/login`
- `POST /auth/refresh`
- `GET /auth/me`

Regras:
- usuario da loja enxerga apenas a propria loja
- usuario master enxerga a plataforma toda
- JWT deve carregar contexto de permissao

### 10. Modulo `platform`
Responsavel pelo painel master da plataforma.

Funcoes:
- listar lojas
- ativar ou bloquear lojas
- ver lojas sem Pix configurado
- ver totais da plataforma
- preparar monetizacao futura

Rotas iniciais:
- `GET /platform/stores`
- `GET /platform/overview`
- `PATCH /platform/stores/<store_id>/status`

## Modelagem recomendada de banco

### Tabelas principais
- `stores`
- `store_addresses`
- `categories`
- `products`
- `product_images`
- `inventories`
- `inventory_movements`
- `customers`
- `orders`
- `order_items`
- `payments`
- `store_users`
- `platform_users`

## Exemplo de relacionamento
- uma loja tem muitas categorias
- uma loja tem muitos produtos
- um produto pertence a uma categoria
- um produto tem muitas imagens
- um produto tem um registro de estoque
- um pedido tem muitos itens
- um pagamento pertence a um pedido

## Convencoes recomendadas
- nome de tabela no plural
- colunas em `snake_case`
- timestamps em UTC
- soft delete quando fizer sentido
- response JSON padronizado

## Exemplo de response padrao
```json
{
  "success": true,
  "message": "Produto atualizado com sucesso.",
  "data": {}
}
```

## Exemplo de response de erro
```json
{
  "success": false,
  "message": "Categoria nao pertence a loja informada.",
  "errors": []
}
```

## Fluxo de request recomendado
1. request chega na rota
2. controller recebe e valida input
3. service executa regra de negocio
4. repository acessa banco
5. service monta resposta
6. controller retorna JSON padronizado

## Middleware e preocupacoes transversais
Precisamos preparar:
- autenticacao JWT
- autorizacao por papel
- injecao do contexto da loja
- tratamento global de excecoes
- log de erros
- paginacao
- filtros por status, data e busca textual

## Validacoes essenciais por modulo

### Store
- slug unico
- chave Pix valida
- email valido

### Category
- nome obrigatorio
- `store_id` obrigatorio

### Product
- nome obrigatorio
- preco maior que zero quando ativo
- 1 a 5 imagens
- SKU unico por loja
- categoria da mesma loja

### Inventory
- estoque nao pode ser menor que zero sem regra explicita
- ajuste manual precisa registrar motivo

### Order
- pedido precisa ter item
- total precisa bater com soma dos itens
- pedido nao pode usar produto de outra loja

### Payment
- valor precisa bater com pedido
- pagamento precisa pertencer a mesma loja do pedido

## Ordem recomendada de implementacao

### Fase 1 - Fundacao da API
- criar projeto Flask
- configurar app factory
- configurar banco
- configurar migrations
- configurar estrutura de modulos
- criar helpers compartilhados

### Fase 2 - Modulo de lojas
- criar `stores`
- criar endereco da loja
- criar cadastro da chave Pix
- criar update de branding

### Fase 3 - Categorias e produtos
- criar `categories`
- criar `products`
- criar `product_images`
- validar 1 a 5 imagens por produto

### Fase 4 - Estoque
- criar `inventories`
- criar `inventory_movements`
- criar ajuste manual de estoque
- criar endpoint de produtos com estoque baixo

### Fase 5 - Clientes e pedidos
- criar `customers`
- criar `orders`
- criar `order_items`
- criar baixa de estoque por pedido

### Fase 6 - Pagamentos
- criar integracao Pix
- salvar cobrancas
- receber webhook
- atualizar pedido e estoque

### Fase 7 - Auth e painel da loja
- criar login
- criar usuarios da loja
- proteger rotas por contexto

### Fase 8 - Painel master
- criar overview da plataforma
- listar lojas
- bloquear, ativar e revisar lojas
- identificar lojas sem Pix configurado

## Estrategia de testes

### Testes unitarios
- services
- validadores
- regras de estoque
- regras de pagamento

### Testes de integracao
- rotas principais
- autenticacao
- isolamento por loja
- criacao de pedido e baixa de estoque

## Criterios de pronto da API
- cada modulo possui controller, service, repository, model e schema
- todas as entidades principais respeitam `store_id`
- categorias e produtos estao isolados por loja
- estoque possui historico de ajuste
- loja consegue cadastrar a propria chave Pix
- painel master consegue ver e gerenciar lojas
- API responde de forma padronizada

## Decisao recomendada
A melhor forma de construir essa API e:
- Flask com app factory
- MVC por modulo
- SQLAlchemy para persistencia
- PostgreSQL como banco principal
- JWT para auth
- separacao forte entre loja e plataforma
- `store_id` como regra obrigatoria de dominio

## Proximo passo pratico
Depois deste plano, a melhor sequencia de execucao e:
1. criar a estrutura base do projeto Flask
2. configurar banco, migrations e app factory
3. implementar primeiro `stores`, `categories` e `products`
4. em seguida `inventory`
5. depois `orders` e `payments`
