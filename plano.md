## Plano de evolucao do Lumina Essence

### Diagnostico atual
- O projeto hoje e um frontend em React + Vite com catalogo, filtro por categoria, carrinho, checkout Pix simulado e assistente em tela.
- Os dados ainda estao estaticos em `constants.ts`, o que e bom para prototipacao, mas nao sustenta multi-lojas nem painel administrativo completo.
- A chave Pix ainda depende de configuracao manual no ambiente, e isso precisa migrar para cadastro direto pelo cliente no painel da loja.
- O dashboard inicial da loja ja existe, mas agora o controle de estoque passa a ser requisito obrigatorio de cada painel por loja.
- O README cita tecnologias e arquitetura que nao batem com o codigo atual. Antes de crescer o produto, precisamos alinhar a base tecnica e a documentacao.

### Objetivo principal
Transformar o projeto de vitrine isolada em uma base de ecommerce multi-lojas, com frontend desacoplado dos dados, tipagens consistentes e caminho claro para backend com Prisma ORM.

### Arquitetura alvo
- Frontend separado por camadas: `features`, `components`, `services`, `types`, `mappers`, `mock`.
- Dominio inicial com entidades claras: `Store`, `Address`, `Category`, `Product`, `Customer`, `Order`, `Payment`.
- Dados do frontend preparados primeiro com objetos e contratos tipados, para depois trocar a origem de mock para API sem retrabalho visual.
- Backend futuro com MVC bem definido, validacao de entrada, Prisma ORM e isolamento por loja (`storeId`).

### Ordem recomendada de evolucao

#### Fase 1 - Arrumar a base do projeto
- Revisar `README.md` para refletir React + Vite + TypeScript, sem citar stack que nao existe hoje.
- Organizar pastas do frontend para evitar crescimento em arquivos soltos na raiz.
- Separar melhor constantes, tipos, mocks e componentes de dominio.
- Padronizar nomenclatura em portugues ou ingles, evitando mistura nas entidades principais.
- Criar um documento simples de decisoes tecnicas para registrar a estrategia multi-lojas.

#### Fase 2 - Modelar o dominio no frontend
- Criar tipagens para `Store`, `StoreOwner`, `Address`, `Category`, `Product` e `Order`.
- Incluir no produto os campos de estoque e operacao como `stock`, `minStock`, `sku` e `status`.
- Substituir o uso de `category: string` por relacao estruturada entre produto e categoria.
- Incluir `storeId` em categorias e produtos para preparar o multi-tenant.
- Mover dados mockados de `constants.ts` para arquivos separados por dominio, por exemplo `mocks/stores.ts`, `mocks/categories.ts` e `mocks/products.ts`.
- Criar adapters ou mapeadores para facilitar a futura migracao para API/Prisma.

#### Fase 3 - Multi-lojas de verdade
- Definir como a loja sera identificada: subdominio, slug na rota ou parametro.
- Criar cadastro de loja com:
  - nome do responsavel
  - nome da loja
  - telefone
  - email
  - endereco
  - cep com preenchimento automatico via ViaCEP
  - chave Pix cadastrada pelo proprio cliente no painel
- Garantir isolamento de dados por loja em todas as entidades.
- Preparar branding por loja: nome, logo, cores, contatos e chave Pix propria.
- Remover a dependencia de configuracao manual da chave Pix no ambiente para lojas em producao.

#### Fase 4 - Catalogo administravel
- Criar cadastro de categorias com `id`, `storeId`, `nome` e `descricao`.
- Criar cadastro de produtos com vinculo obrigatorio a categoria.
- Incluir controle de estoque por produto dentro do painel de cada loja.
- Ajustar os filtros do frontend para ler categorias da loja atual.
- Definir regras minimas de consistencia:
  - nao permitir produto sem categoria
  - nao permitir categoria de outra loja
  - validar preco, estoque e status do produto
  - destacar produtos com estoque baixo ou zerado

#### Fase 5 - Backend e persistencia
- Iniciar backend com MVC bem estruturado.
- Usar Prisma ORM como camada de persistencia.
- Criar modelos iniciais no banco para `stores`, `addresses`, `categories`, `products`, `customers`, `orders` e `payments`.
- Implementar validacoes com DTOs/schemas antes de gravar no banco.
- Expor APIs por contexto de loja e preparar autenticacao do painel.

#### Fase 6 - Checkout real e operacao
- Evoluir o Pix simulado para integracao real com gateway.
- Salvar pedidos, cliente e status do pagamento.
- Dar baixa automatica no estoque quando o pedido for pago ou confirmado.
- Disparar confirmacoes por WhatsApp e email de forma controlada pelo backend.
- Criar historico de pedidos e acompanhamento de status.

### Entregas prioritarias para as proximas etapas
1. Reorganizar o frontend atual em estrutura por dominio.
2. Criar tipagens novas para loja, endereco, categoria e produto com `storeId`.
3. Refatorar `constants.ts` em mocks separados.
4. Atualizar o fluxo de produtos para usar categoria tipada em vez de texto solto.
5. Planejar a entrada do backend com Prisma sem quebrar a interface atual.
6. Criar no painel da loja o cadastro de chave Pix para o proprio cliente configurar sua cobranca.
7. Evoluir o dashboard de cada loja com alertas e acoes de estoque.

### Criterios para considerar a base pronta
- O frontend consegue trocar mock por API sem refazer componentes principais.
- Cada entidade principal possui tipo proprio e relacoes claras.
- Categorias e produtos ja nascem preparados para multi-lojas.
- O cadastro de loja esta definido com todos os campos necessarios.
- A chave Pix da loja pode ser gerenciada pelo proprio cliente sem ajuste manual do time tecnico.
- Cada loja possui dashboard proprio com visao minima de estoque, pedidos e faturamento.
- O projeto tem uma trilha clara entre prototipo, painel administrativo e operacao real.

### Observacoes importantes
- Primeiro devemos fortalecer a estrutura e o contrato dos dados. Entrar cedo demais no Prisma sem organizar o frontend pode gerar retrabalho.
- Multi-lojas impacta tudo: catalogo, checkout, pedidos, categorias e autenticacao. Por isso `storeId` precisa entrar desde o inicio.
- A configuracao da chave Pix precisa sair do `.env` e passar para dados da loja assim que o cadastro administrativo estiver pronto.
- Controle de estoque nao pode ser opcional no dashboard da loja; ele faz parte da operacao minima.
- O proximo foco pratico depois deste plano deve ser a criacao das configuracoes da loja e das acoes administrativas sobre produtos e estoque.
