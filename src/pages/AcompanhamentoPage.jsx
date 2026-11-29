import { useParams, Link } from "react-router-dom";
import { useAcompanhamento } from "../hooks/useAcompanhamento";
import { buscarPedido, ultimoPedido } from "../services/pedidoService";

import { EtapaItem } from "../components/acompanhamento/EtapaItem";
import { NOMES_PAGAMENTO } from "../utils/pagamento";
import { formatCurrency } from "../utils/formatCurrency";
import "./AcompanhamentoPage.css";

const ETAPAS = [
    { nome: "Pedido Recebido", descricao: "O restaurante visualizou e validou seu pedido.", icone: "fa-receipt" },
    { nome: "Em Preparo", descricao: "O chef está finalizando seu pedido.", icone: "fa-bowl-food" },
    { nome: "Saiu para Entrega", descricao: "O entregador está a caminho.", icone: "fa-motorcycle" },
    { nome: "Entregue", descricao: "Pedido entregue. Bom apetite!", icone: "fa-house" },
];

const INTERVALO = 10000;

function estadoDaEtapa(i, etapaAtual) {
    const ultima = ETAPAS.length - 1;
    if (i < etapaAtual || (i === etapaAtual && etapaAtual === ultima)) return "concluido";
    if (i === etapaAtual) return "em-andamento";
    return "aguardando";
}

export function AcompanhamentoPage() {
    const { id } = useParams();
    const pedido = id ? buscarPedido(id) : ultimoPedido();
    const etapa = useAcompanhamento(pedido?.numero, ETAPAS.length, INTERVALO);

    if (!pedido) {
        return (
            <main className="acompanhamento-nEncontrado">
                <h1>Pedido não encontrado</h1>
                <Link to="/">Voltar ao início</Link>
            </main>
        );
    }

    const { endereco } = pedido;

    return (
        <main className="acompanhamento">
            <section className="acomp-card acomp-status">
                <h1><i className="fa-solid fa-utensils"></i> Status em Tempo Real</h1>
                <p className="acomp-numero">Pedido #{pedido.numero}</p>

                <ol className="etapas">
                    {ETAPAS.map((e, i) => (
                        <EtapaItem
                            key={e.nome}
                            nome={e.nome}
                            descricao={e.descricao}
                            icone={e.icone}
                            estado={estadoDaEtapa(i, etapa)}
                        />
                    ))}
                </ol>
            </section>

            <aside className="acomp-card acomp-destino">
                <h2>Destino &amp; Pagamento</h2>

                <div className="acomp-info">
                    <i className="fa-solid fa-location-dot"></i>
                    {endereco ? (
                        <address>
                            <strong>
                                {endereco.rua}, {endereco.numero}
                                {endereco.complemento && ` – ${endereco.complemento}`}
                            </strong>
                            <span>{endereco.bairro} – CEP {endereco.cep}</span>
                        </address>
                    ) : (
                        <p><strong>Retirada no local</strong></p>
                    )}
                </div>

                <div className="acomp-info">
                    <i className="fa-solid fa-money-bill-wave"></i>
                    <p>
                        <strong>{NOMES_PAGAMENTO[pedido.pagamento] ?? pedido.pagamento}</strong>
                        {pedido.troco && <span>Troco para {formatCurrency(pedido.troco)}</span>}
                    </p>
                </div>

                <p className="acomp-total">Total: <strong>{formatCurrency(pedido.total)}</strong></p>
                <Link to="/" className="acomp-voltar">Voltar ao início</Link>
            </aside>
            
            <section className="cart-pedido">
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

                                <strong className="acomp-item-preco">
                                    {formatCurrency(linha.precoUnitario * linha.quantidade)}
                                </strong>
                            </li>
                        ))}
                    </ul>
             </section>
        </main>
    );
}