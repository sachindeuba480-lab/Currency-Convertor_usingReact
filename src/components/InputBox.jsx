
import { useId } from 'react'

// Currency code → country flag
const currencyFlags = {
  usd: '🇺🇸',
  eur: '🇪🇺',
  gbp: '🇬🇧',
  inr: '🇮🇳',
  npr: '🇳🇵',
  jpy: '🇯🇵',
  cny: '🇨🇳',
  krw: '🇰🇷',
  cad: '🇨🇦',
  aud: '🇦🇺',
  nzd: '🇳🇿',
  chf: '🇨🇭',
  sgd: '🇸🇬',
  hkd: '🇭🇰',
  mxn: '🇲🇽',
  brl: '🇧🇷',
  zar: '🇿🇦',
  rub: '🇷🇺',
  try: '🇹🇷',
  thb: '🇹🇭',
  idr: '🇮🇩',
  myr: '🇲🇾',
  php: '🇵🇭',
  vnd: '🇻🇳',
  pkr: '🇵🇰',
  bdt: '🇧🇩',
  lkr: '🇱🇰',
  afn: '🇦🇫',
  aed: '🇦🇪',
  sar: '🇸🇦',
  qar: '🇶🇦',
  kwd: '🇰🇼',
  bhd: '🇧🇭',
  omr: '🇴🇲',
  jod: '🇯🇴',
  ils: '🇮🇱',
  egp: '🇪🇬',
  kes: '🇰🇪',
  ugx: '🇺🇬',
  tzs: '🇹🇿',
  ngn: '🇳🇬',
  ghs: '🇬🇭',
  mad: '🇲🇦',
  dkk: '🇩🇰',
  sek: '🇸🇪',
  nok: '🇳🇴',
  isk: '🇮🇸',
  pln: '🇵🇱',
  czk: '🇨🇿',
  huf: '🇭🇺',
  ron: '🇷🇴',
  bgn: '🇧🇬',
  uah: '🇺🇦',
  gel: '🇬🇪',
  amd: '🇦🇲',
  azn: '🇦🇿',
  kzt: '🇰🇿',
  uzs: '🇺🇿',
  mnt: '🇲🇳',
  khr: '🇰🇭',
  mmk: '🇲🇲',
  lak: '🇱🇦',
  xof: '🌍',
  xaf: '🌍',
  xcd: '🌎',
  xpf: '🌏',
}

function getFlag(currency) {
  return currencyFlags[currency.toLowerCase()] || '🌐'
}

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = 'usd',
  amountDisable = false,
  currencyDisable = false,
  placeholder = 'Enter amount',
}) {
  const amountInputId = useId()
  const currencySelectId = useId()

  return (
    <div className="currency-field">
      <div className="field-topline">
        <label htmlFor={amountInputId}>{label}</label>
        <label htmlFor={currencySelectId}>Currency</label>
      </div>

      <div className="field-controls">
        <input
          id={amountInputId}
          className="amount-input"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          placeholder={placeholder}
          disabled={amountDisable}
          value={amount}
          onChange={(event) =>
            onAmountChange?.(event.target.value)
          }
        />

        <div className="select-wrap">
          <select
            id={currencySelectId}
            className="currency-select"
            value={selectCurrency}
            onChange={(event) =>
              onCurrencyChange?.(event.target.value)
            }
            disabled={currencyDisable}
          >
            {currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {getFlag(currency)} {currency.toUpperCase()}
              </option>
            ))}
          </select>

          <span className="select-chevron" aria-hidden="true">
            ⌄
          </span>
        </div>
      </div>
    </div>
  )
}

export default InputBox
