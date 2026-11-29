# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



- **Componente:** desenha um pedaço da tela (`Header`, `Card`...).
- **Página:** componente que vira uma tela inteira, ligada a um endereço.
- **Context e Provider:** guardam dados que várias telas compartilham.
- **Hook:** função de apoio que começa com `use`.
- **Serviço:** lê e grava no `localStorage`.
- **Util:** funções pequenas de cálculo, validação e formatação.

## 1. Estrutura de pastas

src/
├── main.jsx                  ← ponto de partida: monta o app e o CartProvider
├── App.jsx                   ← lista de rotas (endereço → página)
├── index.css / App.css       ← estilos globais
│
├── context/                  ← dados compartilhados entre telas
│   ├── CartContext.js        ← cria o "canal" do carrinho
│   └── CartProvider.jsx      ← guarda o carrinho e as funções que o alteram
│
├── hooks/                    ← funções de apoio ("use...")
│   ├── useCart.js            ← qualquer tela lê o carrinho por aqui
│   ├── useCardapio.js        ← carrega o cardapio.json
│   └── useAcompanhamento.js  ← controla a etapa do pedido pelo tempo
│
├── services/                 ← único lugar que mexe no localStorage
│   ├── carrinhoService.js
│   └── pedidoService.js
│
├── utils/                    ← cálculos, regras e formatações
│   ├── constants.js · precos.js · validation.js
│   ├── formatCurrency.js · formatadores.js · pagamento.js
│
├── components/               ← peças reutilizáveis
│   ├── Layout/ · Header/ · Footer/
│   ├── Card.jsx · AvaliacaoCard.jsx · QuantidadeInput.jsx
│   ├── CartItem/ · CheckoutForm/
│   └── acompanhamento/EtapaItem.jsx
│
└── pages/                    ← telas completas
    ├── Home · Cardapio · ItemPage · CartPage
    └── ResumoPage · AcompanhamentoPage
```

Cada `.jsx` tem um `.css` com o mesmo nome, como o enunciado pede (um CSS por componente).

Fora do `src`, o arquivo `public/cardapio.json` guarda os pratos. Ele não é `localStorage`: é um arquivo fixo que o `useCardapio` lê com `fetch`.

## 2. Para que serve cada arquivo e quem o usa

### Base

| Arquivo    | Para que serve                                                                | Quem usa           |
|---         |---                                                                            |---                 |
| `main.jsx` | Liga o React à página, ativa o Bootstrap e envolve o app com o `CartProvider` | É o início de tudo |
| `App.jsx`  | Define as rotas (qual endereço abre qual página), todas dentro do `Layout`    | `main.jsx`         |
| `Layout`   | Moldura fixa: Header no topo, a página no meio (`Outlet`) e Footer embaixo    | `App.jsx`          |
 
### Context e hooks

| Arquivo               | Para que serve                                                         | Quem usa |

| `CartContext.js`      | Cria o canal do carrinho (`createContext`)                             | `CartProvider`, `useCart` |
| `CartProvider.jsx`    | **Cérebro do carrinho.** Guarda a lista de itens e oferece `adicionar`, `remover`, `alterarQuantidade`, `limpar`, `total`, `quantidadeTotal` e `tipoEntrega`. Também sincroniza com o `localStorage`     | `main.jsx` |
| `useCart.js`          | Atalho para ler o carrinho. Dá erro claro se esquecerem o Provider     | Header, ItemPage, CartPage, CartItem, CheckoutForm |
| `useCardapio.js`      | Faz o `fetch` do `/cardapio.json` e devolve `itens`, `carregando` e `erro` | Home, Cardapio, ItemPage |
|`useAcompanhamento.js` | Calcula em qual das 4 etapas o pedido está e usa `setTimeout` para avançar (com limpeza do temporizador) | AcompanhamentoPage      |

### Serviços e utils

| Arquivo | Para que serve | Quem usa |

| `carrinhoService.js` | Ler (`loadCarrinho`), gravar (`saveCarrinho`) e apagar (`limparCarrinho`) a chave `carrinho` | `CartProvider` (o `limparCarrinho` hoje não é usado) |
| `pedidoService.js` | Gravar pedido (`salvarPedido`), buscar por número (`buscarPedido`), pegar o último (`ultimoPedido`) e listar (`loadPedidos`) | CheckoutForm, ResumoPage, AcompanhamentoPage |
| `constants.js` | Taxa de entrega (R$ 8) e pedido mínimo (R$ 30) | CheckoutForm |
| `precos.js` | Preço unitário = base + tamanho + adicionais, com desconto | ItemPage, Card |
| `validation.js` | Regras do checkout (nome, e-mail, telefone, endereço só na entrega, troco ≥ total) | CheckoutForm |
| `formatCurrency.js` e `formatadores.js` | Transformam número em "R$ 12,50". Fazem a mesma coisa, então vale unificar | `formatCurrency`: carrinho, checkout, resumo, acompanhamento. `formatarPreco`: Card, ItemPage |
| `pagamento.js` | Traduz "Cartao" para "Cartão de crédito / débito" | AcompanhamentoPage |

### Componentes

| Arquivo | Para que serve | Quem usa |
|---|---|---|
| `Header` | Barra do topo: logo, links, busca (envia para `/cardapio?busca=`) e carrinho com badge | `Layout` |
| `Footer` | Rodapé com contato e links | `Layout` |
| `Card` | Cartão de um prato com preço e botão "pedir" | Home, Cardapio |
| `AvaliacaoCard` | Cartão de um depoimento | Home |
| `QuantidadeInput` | Botões − e + de quantidade | ItemPage |
| `CartItem` | Uma linha do carrinho, com quantidade e lixeira | CartPage |
| `CheckoutForm` | Formulário de entrega ou retirada, dados, pagamento e botão "Confirmar pedido" | CartPage |
| `EtapaItem` | Uma etapa da linha do tempo (concluída, em andamento ou aguardando) | AcompanhamentoPage |

### Páginas

| Página | Rota | O que faz |
|---|---|---|
| `Home` | `/` | Banner, pratos em destaque, horários e depoimentos |
| `Cardapio` | `/cardapio` | Lista com abas por categoria e busca |
| `ItemPage` | `/item/:id` | Personaliza o prato e adiciona ao carrinho |
| `CartPage` | `/carrinho` | Mostra os itens e o checkout |
| `ResumoPage` | `/resumo/:id` | Confirmação com os itens do pedido |
| `AcompanhamentoPage` | `/acompanhar` e `/pedido/:id/acompanhar` | Linha do tempo do status |

## 3. O que está salvo no `localStorage`

Hoje são **duas chaves**: `carrinho` e `pedidos`. Só os dois serviços acima mexem nelas.

### Chave `carrinho`: o pedido em montagem

**O que guarda:** uma lista com uma entrada por prato personalizado. Cada entrada tem:

```
linhaId, itemId, nome, imagem, tamanho,
adicionais [{nome, preco}], observacao,
precoUnitario, quantidade
```

O `linhaId` junta o id do prato, o tamanho, os adicionais e a observação. Por isso o mesmo prato com opções diferentes aparece em linhas separadas, e com opções iguais soma a quantidade.

**Onde nasce:**
1. O `ItemPage` monta o objeto no `handleAdicionar` e chama `adicionar(...)`.
2. O `CartProvider` coloca na lista.
3. O `useEffect` do Provider chama `saveCarrinho`, que grava no `localStorage` a cada mudança.

**Onde é lido:** quando o app abre, o `CartProvider` faz `useState(() => loadCarrinho())`. É a única leitura. Daí em diante a lista vive no estado do React, e o `localStorage` só recebe cópias.

**Quem usa o carrinho, e para quê:**

| Quem           | Para quê                                                                    |
| `ItemPage`     | Adicionar o prato personalizado (`adicionar`)                               |
| `Header`       | Mostrar o número no badge (`quantidadeTotal`)                               |
| `CartPage`     | Listar as linhas, esvaziar, decidir se mostra "carrinho vazio"              |
| `CartItem`     | Aumentar, diminuir e remover (`alterarQuantidade`, `remover`)               |
| `CheckoutForm` | Copiar os itens para o pedido, calcular o total e limpar depois de confirmar|

**Para que existe:** se o cliente recarregar a página ou fechar o navegador, o pedido não se perde.

**Quando some:** ao clicar em "Esvaziar carrinho" ou ao confirmar um pedido, o `limpar()` zera a lista e o `useEffect` grava a lista vazia.

### Chave `pedidos`: pedidos já confirmados

**O que guarda:** uma lista com todos os pedidos finalizados. Cada pedido tem:

```
numero, data, itens (cópia do carrinho), tipo (Entrega/Retirada),
cliente {nome, email, telefone}, endereco {cep, rua, numero, bairro, complemento} ou null,
pagamento, troco, total, status
```

**Onde nasce:** no `handleSubmit` do `CheckoutForm`, depois da validação. Ele monta o objeto, chama `salvarPedido(pedido)`, navega para `/resumo/<número>` e só então chama `limpar()`. Antes do primeiro pedido, essa chave nem existe, e `loadPedidos` devolve uma lista vazia.

**Quem usa, e para quê:**

| Quem | Para quê |
|---|---|
| `CheckoutForm` | **Grava** o pedido novo |
| `ResumoPage` | Busca pelo número da URL e mostra itens, tipo e total |
| `AcompanhamentoPage` | Busca pelo número (ou pega o último) e mostra status, endereço, pagamento e total |

Dois detalhes de projeto que vale saber explicar:

- **`numero` é `Date.now()`**, o horário em que o pedido foi confirmado. Ele serve de número do pedido e também de **horário de início** do acompanhamento: o `useAcompanhamento` calcula a etapa pelo tempo que passou desde esse número. Por isso o status não reinicia ao recarregar a página.
- **`itens` é uma cópia do carrinho no momento da compra.** Isso permite que o resumo continue mostrando os pratos mesmo depois de o carrinho ser esvaziado.

O campo `status: "Recebido"` é gravado mas hoje ninguém o lê, porque a etapa real é calculada pelo tempo.

## 4. O que NÃO está no `localStorage`

| Dado | Onde vive | Consequência |
|---|---|---|
| Entrega ou Retirada (`tipoEntrega`) | Estado do `CartProvider` | Volta para "Entrega" ao recarregar a página |
| Campos do checkout (nome, endereço...) | Estado do `CheckoutForm` | Perdem-se ao recarregar. O enunciado pede salvar dados de formulários, então vale gravar um rascunho |
| Texto da busca | URL (`?busca=`) | Fica no endereço |
| Etapa do acompanhamento | Calculada pelo `numero` do pedido | Não precisa ser salva |
| Usuário logado | Ainda não existe | Entra com o `AuthContext` |

## 5. Caminho de uma compra, do início ao fim

```
1. Cardapio/Home  → useCardapio lê cardapio.json → Card mostra os pratos
2. ItemPage       → cliente escolhe tamanho, adicionais, observação e quantidade
                    → precos.js calcula o valor em tempo real
3. "Adicionar"    → CartProvider.adicionar → grava em localStorage["carrinho"]
                    → Header mostra o badge
4. CartPage       → CartItem altera quantidades; CheckoutForm mostra subtotal, taxa e total
5. "Confirmar"    → validation.js valida → salvarPedido grava em localStorage["pedidos"]
                    → limpar() zera localStorage["carrinho"]
6. ResumoPage     → lê "pedidos" pelo número da URL
7. Acompanhamento → lê "pedidos" e calcula a etapa pelo tempo, com setTimeout
```

## 6. Como mostrar isso na apresentação

No navegador, abra **F12**, aba **Application**, e em **Local Storage** selecione `localhost`. Você verá `carrinho` e `pedidos`. Adicione um prato e veja `carrinho` mudar. Confirme um pedido e veja `carrinho` esvaziar e `pedidos` ganhar uma entrada. É uma forma rápida de provar que a persistência funciona.

Se quiser, eu transformo isso em um documento para você levar para a apresentação.




























//O localStorage só guarda texto. JSON.stringify transforma lista ou objeto em texto na gravação, e JSON.parse faz o contrário na leitura.
// utils/storage.js
export function lerStorage(chave, padrao) {
    try {
        const raw = localStorage.getItem(chave);
        return raw ? JSON.parse(raw) : padrao;
    } catch {
        return padrao;
    }
}

export function salvarStorage(chave, valor) {
    localStorage.setItem(chave, JSON.stringify(valor));
}

//serviço com as 4 operações
js
// services/favoritosService.js
import { lerStorage, salvarStorage } from "../utils/storage";

const CHAVE_FAVORITOS = "favoritos";

export function loadFavoritos() {                          // LER
    return lerStorage(CHAVE_FAVORITOS, []);
}

export function adicionarFavorito(id) {                    // INSERIR
    const lista = loadFavoritos();
    if (lista.includes(id)) return;  
    salvarStorage(CHAVE_FAVORITOS, [...lista, id]);
}

export function removerFavorito(id) {                      // REMOVER UM
    salvarStorage(CHAVE_FAVORITOS, loadFavoritos().filter((f) => f !== id));
}

export function limparFavoritos() {                        // LIMPAR TUDO
    localStorage.removeItem(CHAVE_FAVORITOS);
}

Situação:
Solução                                                         	Exemplo no projeto
Várias telas precisam reagir à mudança                            Context + Provider + hook                    Carrinho
(badge, lista, contador)                                                       

Só uma tela lê ou grava, sob demanda                    Usar o serviço direto, com useState na tela         	Pedidos


Se for o primeiro caso, repita o padrão do carrinho em três arquivos:
// context/FavoritosContext.js
import { createContext } from "react";
export const FavoritosContext = createContext(null);

// context/FavoritosProvider.jsx
import { useState } from "react";
import { FavoritosContext } from "./FavoritosContext";
import { loadFavoritos, adicionarFavorito, removerFavorito } from "../services/favoritosService";

export function FavoritosProvider({ children }) {
    const [favoritos, setFavoritos] = useState(() => loadFavoritos());   // lê ao abrir

    const adicionar = (id) => { adicionarFavorito(id); setFavoritos(loadFavoritos()); };
    const remover = (id) => { removerFavorito(id); setFavoritos(loadFavoritos()); };

    return (
        <FavoritosContext.Provider value={{ favoritos, adicionar, remover }}>
            {children}
        </FavoritosContext.Provider>
    );
}


// hooks/useFavoritos.js
import { useContext } from "react";
import { FavoritosContext } from "../context/FavoritosContext";

export function useFavoritos() {
    const context = useContext(FavoritosContext);
    if (!context) throw new Error("useFavoritos precisa do FavoritosProvider");
    return context;
}



const { favoritos, adicionar, remover } = useFavoritos();
const ehFavorito = favoritos.includes(prato.id);

button onClick=() => (ehFavorito ? remover(prato.id) : adicionar(prato.id))>
    {ehFavorito ? "Remover dos favoritos" : "Favoritar"}
button>


// services/usuarioService.js
import { lerStorage, salvarStorage } from "../utils/storage";

const CHAVE_USUARIO = "usuario";

export const loadUsuario = () => lerStorage(CHAVE_USUARIO, null);   // null = ninguém logado
export const salvarUsuario = (dados) => salvarStorage(CHAVE_USUARIO, dados);
export const removerUsuario = () => localStorage.removeItem(CHAVE_USUARIO);   // logout