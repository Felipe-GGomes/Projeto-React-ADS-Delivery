import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./LoginPage.css";

export function LoginPage() {
    const { entrar, entrarComoConvidado } = useAuth();
    const navigate = useNavigate();
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nome.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
            setErro("Preencha nome e um e-mail válido.");
            return;
        }
        entrar(nome, email);
        navigate("/");
    };

    const handleConvidado = () => {
        entrarComoConvidado();
        navigate("/");
    };

    return (
        <main className="login-page">
            <section className="login-card">
                <h1>Entrar</h1>

                <form onSubmit={handleSubmit} noValidate>
                    <label htmlFor="login-nome">Nome</label>
                    <input id="login-nome" value={nome} onChange={(e) => setNome(e.target.value)} />

                    <label htmlFor="login-email">E-mail</label>
                    <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

                    {erro && <p className="login-erro" role="alert">{erro}</p>}

                    <button type="submit" className="login-btn">Entrar</button>
                </form>

                <div className="login-divisor">ou</div>

                <button type="button" className="login-btn-convidado" onClick={handleConvidado}>
                    Continuar como convidado
                </button>
            </section>
        </main>
    );
}