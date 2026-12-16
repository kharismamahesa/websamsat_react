import { useEffect, useState } from 'react'
import { getBerita, getFaq, getFaqKategori, getLayanan } from '../services/api'

export function useUptData(kantorId) {
  const [data, setData] = useState({ news: [], services: [], faq: [], categories: [] })
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')

    Promise.allSettled([
      getBerita(kantorId, 1, 5),
      getLayanan(),
      getFaq(),
      getFaqKategori(),
    ]).then(([news, services, faq, categories]) => {
      if (!active) return
      setData({
        news: news.status === 'fulfilled' ? news.value.items : [],
        services: services.status === 'fulfilled' ? services.value : [],
        faq: faq.status === 'fulfilled' ? faq.value : [],
        categories: categories.status === 'fulfilled' ? categories.value : [],
      })
      setStatus(
        news.status === 'rejected' && services.status === 'rejected' && faq.status === 'rejected' && categories.status === 'rejected'
          ? 'error'
          : 'ready',
      )
    })

    return () => { active = false }
  }, [kantorId])

  return { ...data, status }
}
