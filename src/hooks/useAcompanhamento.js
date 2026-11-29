import { useState, useEffect } from "react";

function calcularEtapa(inicio, totalEtapas, intervalo) {
    if (!inicio) return 0;
    const decorrido = Date.now() - inicio;
    return Math.min(totalEtapas - 1, Math.floor(decorrido / intervalo));/*aredonda*/
}

export function useAcompanhamento(inicio, totalEtapas, intervalo = 30000) {
    const [etapa, setEtapa] = useState(() => calcularEtapa(inicio, totalEtapas, intervalo));

    useEffect(() => {
        if (!inicio || etapa >= totalEtapas - 1) return;

        const restante = intervalo - ((Date.now() - inicio) % intervalo);

        const timer = setTimeout(() => {
            setEtapa(calcularEtapa(inicio, totalEtapas, intervalo));
        }, restante);

        return () => clearTimeout(timer);
    }, [etapa, inicio, totalEtapas, intervalo]);

    return etapa;
}