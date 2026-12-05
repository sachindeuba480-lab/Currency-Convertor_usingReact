
import { useEffect, useState } from 'react'

function useCurrencyInfo(currency) {
  const [data, setData] = useState({})

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCurrencyInfo() {
      const urls = [
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`,
        `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`,
      ]

      for (const url of urls) {
        try {
          const response = await fetch(url, {
            signal: controller.signal,
          })

          if (!response.ok) continue

          const result = await response.json()

          if (result[currency]) {
            setData(result[currency])
            return
          }
        } catch (error) {
          if (error.name === 'AbortError') return
        }
      }

      if (!controller.signal.aborted) {
        setData({})
        console.error('Currency API failed')
      }
    }

    setData({})
    fetchCurrencyInfo()

    return () => controller.abort()
  }, [currency])

  return data
}

export default useCurrencyInfo
