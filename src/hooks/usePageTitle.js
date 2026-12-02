import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | AppYieldo` : 'AppYieldo | App growth, user acquisition and monetisation'
  }, [title])
}
