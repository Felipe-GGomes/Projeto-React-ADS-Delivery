import { useState, useEffect } from "react";
import { loadCarrinho, saveCarrinho } from "../services/carrinhoService";
import { CartContext } from "./CartContext";

const CHAVE_ORCAMENTO = "orcamento";

function loadOrcamento() {
    try {
        return localStorage.getItem(CHAVE_ORCAMENTO) ?? "";
    } catch {
        return "";
    }
}

export function CartProvider({ children }) {
    const [carrinho, setCarrinho] = useState(() => loadCarrinho());
    const [tipoEntrega, setTipoEntrega] = useState("Entrega");
    const [orcamento, setOrcamento] = useState(loadOrcamento);

    useEffect(() => {
        saveCarrinho(carrinho);
    }, [carrinho]);

    useEffect(() => {
        try {
            if (orcamento) {
                localStorage.setItem(CHAVE_ORCAMENTO, orcamento);
            } else {
                localStorage.removeItem(CHAVE_ORCAMENTO);
            }
        } catch {
            // localStorage indisponível (ex.: modo privado) — segue sem persistir
        }
    }, [orcamento]);

    const adicionar = (item) => {
        setCarrinho((atual) => {
            const existente = atual.find((linha) => linha.linhaId === item.linhaId);

            if (existente) {
                return atual.map((linha) =>
                    linha.linhaId === item.linhaId
                        ? { ...linha, quantidade: linha.quantidade + item.quantidade }
                        : linha
                );
            }

            return [...atual, { ...item, selecionado: true }]
        });
    };

    const remover = (linhaId) => {
        setCarrinho((atual) => atual.filter((linha) => linha.linhaId !== linhaId));
    };

    const alternarSelecao = (linhaId) => {
        setCarrinho((atual) =>
            atual.map((linha) =>
                linha.linhaId === linhaId
                    ? { ...linha, selecionado: !(linha.selecionado ?? true) }
                    : linha
            )
        );
    };

    const alterarQuantidade = (linhaId, quantidade) => {
        if (quantidade < 1) {
            remover(linhaId);
            return;
        }

        setCarrinho((atual) =>
            atual.map((linha) =>
                linha.linhaId === linhaId ? { ...linha, quantidade } : linha
            )
        );
    };

    const limpar = () => {
        setCarrinho([]);
    };

    const removerSelecionados = () => {
        setCarrinho((atual) => atual.filter((linha) => !(linha.selecionado ?? true)));
    };

    const linhasSelecionadas = carrinho.filter((linha) => linha.selecionado ?? true);

    const total = linhasSelecionadas.reduce(
        (soma, linha) => soma + linha.precoUnitario * linha.quantidade,
        0
    );

    const quantidadeTotal = linhasSelecionadas.reduce(
        (soma, linha) => soma + linha.quantidade,
        0
    );

    return (
        <CartContext.Provider
            value={{
                carrinho,
                adicionar,
                remover,
                alternarSelecao,
                alterarQuantidade,
                limpar,
                removerSelecionados,
                linhasSelecionadas,
                total,
                quantidadeTotal,
                tipoEntrega,
                setTipoEntrega,
                orcamento,
                setOrcamento,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
