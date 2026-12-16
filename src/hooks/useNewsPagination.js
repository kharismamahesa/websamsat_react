import { useEffect, useState } from 'react'
import { getBerita } from '../services/api'

export function useNewsPagination(kantorId, perPage = 9) {
  const [page, setPage] = useState(1)
  const [result, setResult] = useState({
    items: [],
    pagination: { current: 1, last: 1, total: 0 },
  })
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setStatus('loading')
    setError('')

    getBerita(kantorId, page, perPage)
      .then((value) => {
        if (!active) return
        setResult(value)
        setStatus('ready')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
      .catch((reason) => {
        if (!active) return
        setError(reason.message)
        setStatus('error')
      })

    return () => { active = false }
  }, [kantorId, page, perPage])

  return {
    ...result,
    status,
    error,
    page,
    setPage,
  }
}
