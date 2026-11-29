import { useEffect } from 'react'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} · Fahari Flowers` : 'Fahari Flowers · Kenya in Bloom. The World in Reach.'
  }, [title])
}
