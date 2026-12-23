"use client"

import type { ComponentProps, MouseEvent } from "react"
import Link from "next/link"

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: `#${string}`
}

/**
 * Link para uma seção da página.
 * O Link comum não rola quando a URL já está na mesma âncora, então aqui a
 * rolagem é feita direto na seção. A URL é atualizada pelo useActiveSection.
 */
export default function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    // Ctrl, Cmd e Shift + clique continuam abrindo em outra aba ou janela
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const section = document.getElementById(href.slice(1))
    if (!section) return

    event.preventDefault()
    section.scrollIntoView()
  }

  return <Link href={href} onClick={handleClick} {...props} />
}
