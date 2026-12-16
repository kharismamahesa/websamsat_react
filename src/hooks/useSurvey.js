import { useEffect, useState } from 'react'
import { getSurvey } from '../services/api'

export function useSurvey(idUptup) {
  const [survey, setSurvey] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setStatus('loading')
    setError('')

    getSurvey(idUptup)
      .then((value) => {
        if (!active) return
        setSurvey(value)
        setStatus('ready')
      })
      .catch((reason) => {
        if (!active) return
        setError(reason.message)
        setStatus('error')
      })

    return () => { active = false }
  }, [idUptup])

  return { survey, status, error }
}
