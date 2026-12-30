import { useEffect, useState } from 'react'

export default function useSanity(load) {
  const [result, setResult] = useState({ loading: true })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    load(signal)
      .then(data => {
        if (!signal.aborted) setResult({ data })
      })
      .catch(() => {
        if (!signal.aborted) setResult({ error: true })
      })
    return () => controller.abort()
  }, [load, attempt])

  function retry() {
    setResult({ loading: true })
    setAttempt(n => n + 1)
  }

  return { ...result, retry }
}
