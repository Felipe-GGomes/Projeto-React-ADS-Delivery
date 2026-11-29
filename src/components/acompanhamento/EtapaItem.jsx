import "./EtapaItem.css";

const TEXTO_ESTADO = {
    concluido: "Concluído",
    "em-andamento": "Em andamento",
    aguardando: "Aguardando",
};

export function EtapaItem({ nome, descricao, icone, estado }) {
    return (
        <li
            className={`etapa-item ${estado}`}
            aria-current={estado === "em-andamento" ? "step" : undefined}
        >
            <span className="etapa-icone" aria-hidden="true">
                <i className={`fa-solid ${estado === "concluido" ? "fa-check" : icone}`}></i>
            </span>

            <div className="etapa-conteudo">
                <div className="etapa-topo">
                    <h3>
                        {nome}
                        {estado === "em-andamento" && <span className="etapa-agora">AGORA</span>}
                    </h3>
                    <span className="etapa-estado">{TEXTO_ESTADO[estado]}</span>
                </div>
                <p>{descricao}</p>
            </div>
        </li>
    );
}