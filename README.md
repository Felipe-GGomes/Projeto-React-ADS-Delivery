# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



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