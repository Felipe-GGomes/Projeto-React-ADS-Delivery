import { Link, useParams } from "react-router-dom";
import { buscarPedido } from "../services/pedidoService";
import { formatCurrency } from "../utils/formatCurrency";

export function ResumoPage() {
    const { id } = useParams();
    const pedido = buscarPedido(id);

    if (!pedido) {
        return (
            <main className="cart-page">
                <h1>Nenhum pedido encontrado</h1>
                <Link to="/">Voltar ao início</Link>
            </main>
        );
    }

    return (
        <main className="cart-page">
            <h1>Pedido confirmado!</h1>
            <p>Número do pedido: <strong>#{pedido.numero}</strong></p>
            <p>Forma de recebimento: {pedido.tipo}</p>
            <p>Total: {formatCurrency(pedido.total)}</p>

        <h2>Itens do pedido</h2>
        <ul className="cart-list">
            {pedido.itens.map((linha) => (
                <li key={linha.linhaId} className="cart-item">
                    <img className="cart-item-img" src={linha.imagem} alt={linha.nome} />

                    <div className="cart-item-info">
                        <h3>{linha.quantidade}x {linha.nome}</h3>
                        <p>Tamanho: {linha.tamanho}</p>
                        {linha.adicionais.length > 0 && (
                            <p>Adicionais: {linha.adicionais.map((a) => a.nome).join(", ")}</p>
                        )}
                        {linha.observacao && <p>Obs.: {linha.observacao}</p>}
                    </div>
                </li>
            ))}
        </ul>

            <Link to={`/pedido/${pedido.numero}/acompanhar`}>Acompanhar pedido</Link>
            <Link to="/"> * Voltar ao início</Link>

        </main>
    );
}