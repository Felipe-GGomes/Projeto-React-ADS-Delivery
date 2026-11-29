import { useState, useEffect } from 'react'

export function useAvaliacoes () {
    const [avaliacao, setAvaliacao] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(null)

    useEffect(() => {
        fetch('/avaliacao.json')
            .then((res) => {
                if(!res.ok) throw new Error('Falha ao carregar as avaliações!')
                return res.json()
            })
            .then(setAvaliacao)
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false))
    }, [])

    return { avaliacao, carregando, erro }
}