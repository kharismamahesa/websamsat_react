import { useEffect, useState } from 'react'
import { getBeritaDetail } from '../services/api'

export function useNewsDetail(id, kantorId) {
  const [item, setItem] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setStatus('loading')
    setError('')

    getBeritaDetail(id, kantorId)
      .then((value) => {
        if (!active) return
        setItem(value)
        setStatus('ready')
      })
      .catch((reason) => {
        if (!active) return
        setError(reason.message)
        setStatus('error')
      })

    return () => { active = false }
  }, [id, kantorId])

  return { item, status, error }
}
