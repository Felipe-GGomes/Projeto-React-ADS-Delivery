const CHAVE_PEDIDOS = "pedidos";

export function loadPedidos() {
    try {
        const raw = localStorage.getItem(CHAVE_PEDIDOS);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function salvarPedido(pedido) {
    const pedidos = loadPedidos();
    localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify([...pedidos, pedido]));
}

export function buscarPedido(numero) {
    return loadPedidos().find((p) => String(p.numero) === String(numero));
}

export function ultimoPedido() {
    const pedidos = loadPedidos();
    return pedidos[pedidos.length - 1];
}