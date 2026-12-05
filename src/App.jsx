
import { useMemo, useState } from 'react'
import InputBox from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'

function SwapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="swap-icon">
      <path d="M7 7h13m0 0-4-4m4 4-4 4M17 17H4m0 0 4 4m-4-4 4-4" />
    </svg>
  )
}

function App() {
  const [amount, setAmount] = useState('')
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('npr')
  const [convertedAmount, setConvertedAmount] = useState('')
  const [hasConverted, setHasConverted] = useState(false)

  const currencyInfo = useCurrencyInfo(from)

  const options = useMemo(
    () => Object.keys(currencyInfo).sort(),
    [currencyInfo]
  )

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
    setHasConverted(false)
  }

  const convert = (event) => {
    event.preventDefault()

    if (amount === '' || !Number.isFinite(Number(amount))) return

    const rate = currencyInfo[to]

    if (typeof rate === 'number' && Number.isFinite(rate)) {
      setConvertedAmount(String(Number(amount) * rate))
      setHasConverted(true)
    }
  }

  const handleCurrencyChange = (currency, type) => {
    if (type === 'from') {
      setFrom(currency)
    } else {
      setTo(currency)
    }

    setConvertedAmount('')
    setHasConverted(false)
  }

  return (
    <main className="app-shell">
      <div className="background-image" aria-hidden="true" />
      <div className="background-overlay" aria-hidden="true" />

      <section className="converter-card">
        <div className="brand-row">
          <div className="brand-mark">↗</div>
          <span>EXCHANGE / CONVERTER</span>
        </div>

        <header className="heading-block">
          <p className="eyebrow">SIMPLE · FAST · GLOBAL</p>
          <h1>Currency Converter</h1>
          <p className="subtitle">
            Convert currencies with the latest available exchange rates.
          </p>
        </header>

        <form onSubmit={convert}>
          <div className="fields-stack">
            <InputBox
              label="You send"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) =>
                handleCurrencyChange(currency, 'from')
              }
              selectCurrency={from}
              onAmountChange={(value) => {
                setAmount(value)
                setHasConverted(false)
              }}
              placeholder="Enter amount"
            />

            <div className="swap-row">
              <span className="swap-line" />
              <button
                type="button"
                className="swap-button"
                onClick={swap}
                aria-label="Swap currencies"
              >
                <SwapIcon />
              </button>
              <span className="swap-line" />
            </div>

            <InputBox
              label="They receive"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) =>
                handleCurrencyChange(currency, 'to')
              }
              selectCurrency={to}
              amountDisable
              placeholder="Converted amount"
            />
          </div>

          <button
            className="convert-button"
            type="submit"
            disabled={!options.length || amount === ''}
          >
            {hasConverted ? 'Convert again' : 'Convert'}
            <span>↗</span>
          </button>
        </form>

        <footer className="card-footer">
          <span className="status-dot" />
          <span>
            {options.length
              ? 'Exchange rates loaded'
              : 'Loading exchange rates…'}
          </span>
          <span className="footer-separator">•</span>
          <span>{from.toUpperCase()} → {to.toUpperCase()}</span>
        </footer>
      </section>

      <p className="page-note">
        Rates are indicative and may differ from your bank or provider.
      </p>
    </main>
  )
}

export default App
