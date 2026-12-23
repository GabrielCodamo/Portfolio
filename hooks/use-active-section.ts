"use client"

import { useEffect, useState } from "react"

/**
 * Observa as seções e devolve o id da que está no meio da tela.
 * Também mantém a âncora da URL igual à seção visível.
 * `ids` precisa ser uma constante fora do componente, para não recriar o observador.
 */
export function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (!visible) return

        const { id } = visible.target
        setActiveId(id)

        // A primeira seção é o topo da página, então fica sem âncora
        const hash = id === ids[0] ? "" : `#${id}`
        if (window.location.hash !== hash) {
          window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`)
        }
      },
      // Reduz a área observada a uma linha no meio da tela: só uma seção por vez
      { rootMargin: "-50% 0px -50% 0px" }
    )

    ids.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [ids])

  return activeId
}
