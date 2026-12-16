# Delivery Artesanal

Aplicação web de delivery de hambúrgueres e porções feita em React. Dá pra ver o cardápio, montar o pedido escolhendo tamanho e adicionais, finalizar com entrega ou retirada e acompanhar o status do pedido em tempo real.

Projeto da disciplina de Linguagens de Estruturação e Apresentação de Conteúdo (LA43S, UTFPR, ADS), feito em dupla com o Jhonathan.

## O que dá pra fazer

- **Início:** banner, pratos em destaque, promoções da semana e avaliações de clientes
- **Cardápio:** lista de pratos com filtro por categoria (Hambúrgueres e Porções)
- **Página do prato:** ingredientes, escolha de tamanho, adicionais, observação e quantidade, com o preço atualizado na hora (incluindo desconto quando o prato está em promoção)
- **Carrinho:** alterar quantidade, remover item e esvaziar. Cada item tem uma caixinha para entrar ou não no pedido (só os marcados são cobrados e enviados), e o carrinho continua salvo mesmo se fechar a aba
- **Orçamento:** o cliente pode informar quanto quer gastar e a tela mostra o saldo restante já descontando a taxa de entrega (verde, laranja ou vermelho). Se o total passar do orçamento, o botão de confirmar fica bloqueado
- **Finalização do pedido:** entrega ou retirada, dados do cliente, endereço, forma de pagamento (Pix, cartão ou dinheiro com troco), com validação dos campos. O resumo de valores mostra o subtotal dos itens, a taxa de entrega de R$ 8,00 (grátis na retirada) e o total a pagar, e o pedido só é confirmado se atingir o mínimo de R$ 30,00 em itens
- **Resumo do pedido:** número do pedido, itens e total
- **Acompanhamento:** linha do tempo com 4 etapas (Pedido Recebido, Em Preparo, Saiu para Entrega e Entregue) que avançam sozinhas
- **Login simples:** entrar com nome e e-mail ou continuar como convidado

## Telas e rotas

| Rota | Tela |
|---|---|
| `/` | Início |
| `/cardapio` | Cardápio |
| `/item/:id` | Detalhes do prato |
| `/carrinho` | Carrinho e finalização |
| `/resumo/:id` | Resumo do pedido |
| `/pedido/:id/acompanhar` | Acompanhamento de um pedido |
| `/acompanhar` | Acompanhamento do último pedido |
| `/login` | Login |

## Tecnologias

- React 19
- Vite
- React Router
- Bootstrap 5
- Font Awesome (ícones)
- ESLint

## Como o projeto funciona por dentro

Não tem back-end. Os dados ficam em arquivos JSON e no navegador:

- O cardápio e as avaliações são lidos de `public/cardapio.json` e `public/avaliacao.json`, por hooks (`useCardapio` e `useAvaliacoes`)
- O carrinho, o orçamento, os pedidos e o usuário logado ficam no `localStorage`
- O acompanhamento é simulado: o hook `useAcompanhamento` avança a etapa do pedido a cada 10 segundos

Alguns conceitos de React usados no código:

- **Estado e efeitos:** `useState` e `useEffect` em formulários, hooks e providers
- **Context API:** `CartContext` (carrinho) e `AuthContext` (usuário), com `CartProvider` e `AuthProvider`
- **Hooks próprios:** `useCart`, `useAuth`, `useCardapio`, `useAvaliacoes` e `useAcompanhamento`
- **Rotas:** `react-router-dom` com layout compartilhado, parâmetros de URL e navegação por código
- **Métodos de array:** `map`, `filter`, `find` e `reduce` para listas, filtros, promoções e total do carrinho

## Estrutura

```
src
├── components/   Header, Footer, Layout, Card, CartItem, CheckoutForm e outros
├── context/      CartContext e AuthContext (com seus providers)
├── hooks/        useCart, useAuth, useCardapio, useAvaliacoes, useAcompanhamento
├── pages/        Home, Cardapio, ItemPage, CartPage, ResumoPage, AcompanhamentoPage, LoginPage
├── services/     acesso ao localStorage (carrinho e pedidos)
└── utils/        preços, formatação, validação e pagamento
public/           cardapio.json, avaliacao.json e imagens dos pratos
```

## Como rodar

Precisa do Node.js instalado.

```bash
git clone https://github.com/Felipe-GGomes/Projeto-React-ADS-Delivery.git
cd Projeto-React-ADS-Delivery
npm install
npm run dev
```

Depois é só abrir o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Outros comandos:

```bash
npm run build     gera a versão de produção
npm run preview   testa a versão de produção
npm run lint      roda o ESLint
```

## Autores

- Felipe Gomes ([GitHub](https://github.com/Felipe-GGomes) | [LinkedIn](https://linkedin.com/in/felipegabriel-gomes))
- Jhonathan
