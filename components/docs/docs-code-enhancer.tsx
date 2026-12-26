'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

import { copyText } from '@/lib/clipboard'

export function DocsCodeEnhancer() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.getElementById('docs-content')
    if (!root) return undefined

    const cleanups: (() => void)[] = []

    root.querySelectorAll<HTMLPreElement>('pre').forEach((pre) => {
      if (pre.parentElement?.classList.contains('docs-code')) return

      const wrapper = document.createElement('div')
      wrapper.className = 'docs-code'
      pre.parentNode?.insertBefore(wrapper, pre)
      wrapper.appendChild(pre)

      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'docs-copy'
      button.textContent = 'Copy'
      button.setAttribute('aria-label', 'Copy code block')

      let timer: ReturnType<typeof setTimeout> | undefined

      const onClick = async () => {
        const codeElement = pre.querySelector('code')
        const code = (codeElement?.innerText ?? pre.innerText).replace(/\n$/, '')
        const ok = await copyText(code)
        if (!ok) return

        button.dataset.copied = 'true'
        button.textContent = 'Copied'
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
          delete button.dataset.copied
          button.textContent = 'Copy'
        }, 1800)
      }

      button.addEventListener('click', onClick)
      wrapper.appendChild(button)

      cleanups.push(() => {
        button.removeEventListener('click', onClick)
        if (timer) clearTimeout(timer)
        button.remove()
        if (wrapper.parentNode) wrapper.parentNode.insertBefore(pre, wrapper)
        wrapper.remove()
      })
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [pathname])

  return null
}
