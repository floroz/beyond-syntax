import { useRouter } from '@tanstack/react-router'
import type { ComponentProps } from 'react'

type Props = ComponentProps<'a'> & { href: string }

// Catalog and outline links already have URLs, including literal fragment links.
export function SiteLink({ href, onClick, ...props }: Props) {
  const router = useRouter()
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event)
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey ||
          props.target ||
          event.currentTarget.hasAttribute('download')
        )
          return
        const url = new URL(event.currentTarget.href)
        if (url.origin !== location.origin) return
        event.preventDefault()
        if (url.href === location.href && url.hash) {
          document.getElementById(url.hash.slice(1))?.scrollIntoView()
          return
        }
        void router.navigate({
          href: url.pathname + url.search + url.hash,
          hashScrollIntoView: false,
          resetScroll: false,
        })
      }}
    />
  )
}
