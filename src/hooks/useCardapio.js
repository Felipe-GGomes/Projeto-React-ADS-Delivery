import { useState, useEffect } from 'react'

export function useCardapio () {
    const [itens, setItens] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(null)

    useEffect(() => {
        fetch('/cardapio.json')
            .then((res) => {
                if(!res.ok) throw new Error('Falha ao carregar o cardápio!')
                return res.json()
            })
            .then(setItens)
            .catch((e) => setErro(e.message))
            .finally(() => setCarregando(false))
    }, [])

    return { itens, carregando, erro }
}