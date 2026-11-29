import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";

const CHAVE_USUARIO = "usuario";

function loadUsuario() {
    try {
        const raw = localStorage.getItem(CHAVE_USUARIO);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(loadUsuario);

    useEffect(() => {
        if (usuario) {
            localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
        } else {
            localStorage.removeItem(CHAVE_USUARIO);
        }
    }, [usuario]);

    const entrar = (nome, email) => setUsuario({ nome, email, convidado: false });
    const entrarComoConvidado = () => setUsuario({ nome: "Convidado", email: "", convidado: true });
    const sair = () => setUsuario(null);

    return (
        <AuthContext.Provider value={{ usuario, entrar, entrarComoConvidado, sair }}>
            {children}
        </AuthContext.Provider>
    );
}