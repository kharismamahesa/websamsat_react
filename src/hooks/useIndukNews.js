import { useEffect, useState } from 'react'
import { getBeritaInduk } from '../services/api'

export function useIndukNews() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')

    getBeritaInduk(1, 5)
      .then((value) => {
        if (!active) return
        setItems(value.items)
        setStatus('ready')
      })
      .catch(() => {
        if (!active) return
        setStatus('error')
      })

    return () => { active = false }
  }, [])

  return { items, status }
}
