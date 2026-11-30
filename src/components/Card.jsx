import './Card.css';
import { Link } from 'react-router-dom';
import { calcularPrecoUnitario } from '../utils/precos';
import { formatarPreco } from '../utils/formatadores';

export function Card({ prato, promocao = false }) {
  const temDesconto = (prato.desconto ?? 0) > 0;
  const precoFinal = calcularPrecoUnitario(prato, { acrescimo: 0 });

  return (
    <article className="card" style={{ maxWidth: "320px" }}>
      {promocao && temDesconto && (
        <span className="card-badge">-{prato.desconto}%</span>
      )}

      <img
        src={prato.imagem}
        className="card-img-top"
        alt={prato.nome}
      />
      <div className="card-body">
        <h2 className="card-title">{prato.nome}</h2>
        <p className="card-text">{prato.descricao}</p>
        <div className="card-bottom">
          <div className="card-preco">
            {temDesconto ? (
              <>
                <span className="preco-antigo">{formatarPreco(prato.precoBase)}</span>
                <h3 className="preco-atual">{formatarPreco(precoFinal)}</h3>
              </>
            ) : (
              <h3 className="preco-atual">{formatarPreco(prato.precoBase)}</h3>
            )}
          </div>
          <Link to={`/item/${prato.id}`} className="btn-solid theme-primary">
            <i className="fa-solid fa-plus"></i> pedir
          </Link>
        </div>
      </div>
    </article>
  );
}