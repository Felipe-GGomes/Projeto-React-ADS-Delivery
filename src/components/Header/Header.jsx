import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../assets/logo.png';
import './Header.css';

export function Header() {
  const { usuario, sair } = useAuth();
  const { quantidadeTotal } = useCart();
  const [busca, setBusca] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const navegar = useNavigate();

  const alternarMenu = () => setMenuAberto((aberto) => !aberto);
  const fecharMenu = () => setMenuAberto(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // impede que a página recarregue
    const termo = busca.trim();
    if (!termo) return;
    fecharMenu();
    navegar(`/cardapio?busca=${encodeURIComponent(termo)}`);
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">

          <Link className="navbar-brand navbar-logo" to="/" onClick={fecharMenu}>
            <img src={logo} alt="Logo Delivery Artesanal" width="70" className="logo_img" />
            <span className="logo_text">Delivery Artesanal</span>
          </Link>

          {/* Carrinho e perfil ficam fora do menu para aparecer também no celular */}
          <div className="user-info">
            <Link to="/carrinho" className="user-bag-link" aria-label={`Carrinho com ${quantidadeTotal} itens`} onClick={fecharMenu}>
              <i className="user-bag fa-solid fa-bag-shopping"></i>
              {quantidadeTotal > 0 && <span className="user-bag-badge">{quantidadeTotal}</span>}
            </Link>

            {usuario ? (
              <button type="button" className="user-sair" onClick={sair} aria-label={`Sair (${usuario.nome})`} title={`Sair (${usuario.nome})`}>
                <span className="user-sair-texto">Olá, {usuario.nome} (sair)</span>
                <i className="user-sair-icone fa-solid fa-right-from-bracket" aria-hidden="true"></i>
              </button>
            ) : (
              <Link to="/login" aria-label="Entrar" onClick={fecharMenu}>
                <i className="user-perfil fa-solid fa-circle-user fa-2xl"></i>
              </Link>
            )}
          </div>

          <button
            className="navbar-toggler"
            type="button"
            onClick={alternarMenu}
            aria-controls="navbarSupportedContent"
            aria-expanded={menuAberto}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`navbar-options collapse navbar-collapse${menuAberto ? ' show' : ''}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" aria-current="page" to="/" onClick={fecharMenu}>Início</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/cardapio" onClick={fecharMenu}>Cardápio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/acompanhar" onClick={fecharMenu}>Acompanhar pedido</Link>
              </li>
            </ul>

            <form className="nav-search d-flex" role="search" onSubmit={handleSubmit}>
              <i className="nav-search-item fa-solid fa-magnifying-glass"></i>
              <input
                className="form-control"
                type="search"
                placeholder="Buscar pratos"
                aria-label="Buscar pratos"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </form>
          </div>

        </div>
      </nav>
    </header>
  );
}
