import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { useEffect, useState, useRef, useCallback } from 'react'
import { validateInputs } from '@/lib/validation'
import TradeStore from '@/src/zustand/users/Trade'
import {
  appendForm,
  formatDate,
  formatMoney,
  formatTimeTo12Hour,
} from '@/lib/helpers'
import { User, Wallet } from '@/src/interface/team/interface'
import { useAuthStore } from '@/src/zustand/authStore'
import WalletStore from '@/src/zustand/team/Wallet'
import Pagination from '../Admin/Pagination'
import Image from 'next/image'
import { Trade } from '@/src/interface/user/interface'
import { usePathname } from 'next/navigation'
import { Get } from '@/lib/api'

interface TradingViewOrdersProps {
  pair: string // Currency pair, e.g., "EURUSD"
  theme?: 'light' | 'dark' // Optional: Light or dark theme
}

type TradingViewWidget = {
  remove: () => void
  activeChart: () => unknown
}

// type CandleData = {
//   t: number;
//   o: string;
//   h: string;
//   l: string;
//   c: string;
// };

// type WebSocketData = {
//   k: CandleData;
// };

declare global {
  interface Window {
    TradingView: {
      widget: new (options: TradingViewWidgetOptions) => TradingViewWidget
    }
  }
}

interface TradingViewWidgetOptions {
  container_id: string
  width: string | number
  height: string | number
  symbol: string
  interval: string
  timezone: string
  theme: string
  style: string
  locale: string
  toolbar_bg: string
  enable_publishing: boolean
  allow_symbol_change: boolean
  drawings_access: {
    type: string
    tools: { name: string }[]
  }
  overrides?: Record<string, unknown>
  studies?: string[]
}

const TradingViewOrders: React.FC<TradingViewOrdersProps> = ({
  pair,
  theme = 'dark',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isWallet, setIsWallet] = useState(false)
  const [isTypeTrade, setIsTypeTrade] = useState(false)
  const [start, setStart] = useState(true)
  const { setMessage } = MessageStore()
  const { postItem, results, count, getTrades, reshuffleResults } = TradeStore()
  const { walletResults } = WalletStore()
  const [walletName, setWalletName] = useState('Select Name')
  const [typeTrade, setTypeTrade] = useState('buy')
  const [wallet, setWallets] = useState<Wallet>()
  const [lotSize, setLotSize] = useState<number>(0.01)
  const [stopLoss, setStopLoss] = useState<number | null>(null)
  const [takeProfit, setTakeProfit] = useState<number | null>(null)
  const [latestPrice, setLatestPrice] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const prevPage = useRef(currentPage)
  const { pat } = NavStore()
  const [profits, setProfits] = useState<{ [key: number]: number }>({})
  const { user } = useAuthStore()

  const pathname = usePathname()
  const url = '/trade/'

  const tradeTypes = ['sell', 'buy']
  const leverage = 1

  useEffect(() => {
    if (!containerRef.current) return
    const scriptId = 'tradingview-widget-script'

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://s3.tradingview.com/tv.js'
      script.async = true
      script.onload = () => initializeWidget()
      document.body.appendChild(script)
    } else {
      initializeWidget()
    }
  }, [pair])

  useEffect(() => {
    // Function to fetch the crypto price
    const fetchPrice = async () => {
      const baseURL = 'https://kevin-djho.onrender.com/api/getPrice'
      // const baseURL =
      //   process.env.NODE_ENV === "production"
      //     ? "https://kevin-djho.onrender.com/api/getPrice"
      //     : "http://localhost:8080/api/getPrice";
      try {
        const url = `${baseURL}?pair=${pair}`

        // Fetch data from Bybit API
        const response = await Get(url)
        // Extract price
        // const tickerData = response.data.result.list[0];
        setLatestPrice(Number(response.data.price))
        setIsLoading(false)
      } catch (err) {
        console.error('Error fetching price:', err)
      }
    }

    fetchPrice()

    const interval = setInterval(fetchPrice, 5000)

    return () => clearInterval(interval)
  }, [pair])

  const initializeWidget = useCallback(() => {
    if (!window.TradingView || !containerRef.current) return

    containerRef.current.innerHTML = ''

    const formattedPair = pair.replace('/', '').toUpperCase()
    const exchange = 'BINANCE'
    const symbol = `${exchange}:${formattedPair}`

    new window.TradingView.widget({
      container_id: containerRef.current.id,
      width: '100%',
      height: 500,
      symbol: symbol,
      interval: 'D',
      timezone: 'Etc/UTC',
      theme: theme,
      style: '1',
      locale: 'en',
      toolbar_bg: '#f1f3f6',
      enable_publishing: false,
      allow_symbol_change: true,
      drawings_access: {
        type: 'black',
        tools: [{ name: 'LineToolHorizontal' }],
      },
      overrides: {
        'paneProperties.horizontalLineProperties.color': '#ff9800',
      },
      studies: [],
    })

    // setChartWidget(widget);
  }, [pair, theme])

  useEffect(() => {
    reshuffleResults()
    if (user) {
      getTrads(user)
    }

    setInterval(() => {
      if (user) {
        getTrads(user)
      }
    }, 60 * 1000)

    prevPage.current = currentPage
  }, [currentPage, user])

  const handleOpenForm = () => setIsFormOpen(true)
  const handleCloseForm = () => setIsFormOpen(false)

  const getTrads = (user: User) => {
    const params = pathname.includes('admin')
      ? `?limit=${page_size}&page=${currentPage}&sort=${sort}&status=0`
      : `?limit=${page_size}&page=${currentPage}&sort=${sort}&username=${user.username}&status=0`
    getTrades(`${url}${params}`, setMessage)
  }

  const closeTrade = (item: Trade, index: number) => {
    if (profits[index] && user) {
      const form = {
        walletId: Number(item.walletId),
        type: item.type,
        profit: Number(profits[index]),
        username: item.username,
        closeTime: new Date().getTime(),
        id: Number(item.id),
        status: true,
        closePrice: Number(latestPrice),
      }

      if (pathname.includes('admin')) {
        postItem(`${url}close/?limit=${page_size}&status=0`, form, setMessage)
      } else {
        postItem(
          `${url}close/?username=${user?.username}&limit=${page_size}&status=0`,
          form,
          setMessage
        )
      }
    }
  }

  const setWallet = (item: Wallet) => {
    setWalletName(item.walletName)
    setIsWallet(false)
    setWallets(item)
  }

  const calculateLoss = (
    ls: number,
    n: number,
    sl: number,
    tradeType: string
  ): number => {
    let loss: number
    if (tradeType === 'buy') {
      loss = (n - sl) * ls * leverage
    } else {
      loss = (sl - n) * ls * leverage
    }
    return Math.max(0, loss)
  }

  const calculateProfit = (
    ls: number,
    n: number,
    tp: number,
    tradeType: string
  ): number => {
    let profit: number

    if (tradeType === 'buy') {
      profit = (tp - n) * ls * leverage
    } else {
      profit = (n - tp) * ls * leverage
    }

    return profit
  }

  useEffect(() => {
    results.forEach((item, index) => {
      const profit = profits[index] || 0
      if (profit < 0 && Math.abs(profit) > Number(item.slAmount)) {
        closeTrade(item, index)
      } else if (profit > 0 && profit > Number(item.tpAmount)) {
        closeTrade(item, index)
      }
    })
  }, [profits, results])

  useEffect(() => {
    setProfits((prevProfits) => {
      const updatedProfits = { ...prevProfits }

      results.forEach((item, index) => {
        updatedProfits[index] = calculateProfit(
          Number(item.lotSize),
          Number(item.entry),
          Number(latestPrice),
          item.type
        )
      })

      return updatedProfits
    })

    if (start && latestPrice) {
      setStopLoss(Number(latestPrice) - 1000)
      setTakeProfit(1000 + Number(latestPrice))
      setStart(false)
    }
  }, [latestPrice])

  const calculateSL = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (Number(value) < 0) e.target.value = `1`

    if (Number(value) < 0) {
      setStopLoss(1)
      calculateLoss(lotSize, Number(latestPrice), Number(1), typeTrade)
    } else {
      setStopLoss(parseFloat(value))
      calculateLoss(lotSize, Number(latestPrice), Number(value), typeTrade)
    }
  }

  const selectTradeType = (type: string) => {
    setTypeTrade(type)
    setIsTypeTrade(false)
    if (type === 'buy') {
      setStopLoss(Number(latestPrice) - 1000)
      setTakeProfit(Number(latestPrice) + 1000)
    } else {
      setStopLoss(Number(latestPrice) + 1000)
      setTakeProfit(Number(latestPrice) - 1000)
    }
  }

  const handlePlaceTrade = (tradeType: string) => {
    if (!lotSize || !stopLoss || !takeProfit || !wallet) {
      setMessage('All fields are required.', false)
      return
    }

    if (
      tradeType === 'buy' &&
      (stopLoss >= latestPrice! || takeProfit <= latestPrice!)
    ) {
      setMessage(
        'For a BUY trade, Stop Loss must be below and Take Profit must be above the current price.',
        false
      )
      return
    }

    if (
      tradeType === 'sell' &&
      (stopLoss <= latestPrice! || takeProfit >= latestPrice!)
    ) {
      setMessage(
        'For a SELL trade, Stop Loss must be above and Take Profit must be below the current price.',
        false
      )
      return
    }

    const amount = Number(
      calculateLoss(lotSize, Number(latestPrice), stopLoss, tradeType)
    )

    const profit = Number(
      calculateProfit(lotSize, Number(latestPrice), takeProfit, tradeType)
    )

    if (Number(wallet.balance) < amount) {
      setMessage(
        `You do not have enough balance ($${amount}) in your ${wallet.walletName} wallet.`,
        false
      )
      return
    }

    const inputsToValidate = [
      {
        name: 'type',
        value: typeTrade,
        rules: { blank: true },
        field: 'Type',
      },
      {
        name: 'symbol',
        value: pair,
        rules: { blank: true },
        field: 'Pair',
      },
      {
        name: 'lotSize',
        value: lotSize,
        rules: { blank: true },
        field: 'Lot Size',
      },
      {
        name: 'username',
        value: String(user?.username),
        rules: { blank: true },
        field: 'Username',
      },
      {
        name: 'sl',
        value: stopLoss,
        rules: { blank: true },
        field: 'Stop Loss',
      },
      {
        name: 'tp',
        value: takeProfit,
        rules: { blank: true },
        field: 'Take Profit',
      },
      {
        name: 'tpAmount',
        value: profit.toFixed(2),
        rules: { blank: true },
        field: 'Profit',
      },
      {
        name: 'entry',
        value: latestPrice,
        rules: { blank: true },
        field: 'Entry',
      },
      {
        name: 'status',
        value: true,
        rules: { blank: false },
        field: 'Status',
      },
      {
        name: 'slAmount',
        value: amount.toFixed(2),
        rules: { blank: true },
        field: 'Amount',
      },
      {
        name: 'walletId',
        value: Number(wallet?.id),
        rules: { blank: false },
        field: 'Wallet ID',
      },
      {
        name: 'walletSymbol',
        value: String(wallet?.picture),
        rules: { blank: false },
        field: 'Wallet Picture',
      },
      {
        name: 'walletName',
        value: String(wallet?.walletName),
        rules: { blank: false },
        field: 'Wallet Name',
      },
      {
        name: 'reality',
        value: pathname.includes('demo') ? 'demo' : 'real',
        rules: { blank: false },
        field: 'Wallet Name',
      },
      {
        name: 'time',
        value: new Date().getTime(),
        rules: { blank: true },
        field: 'Time',
      },
    ]

    const { messages } = validateInputs(inputsToValidate)
    const getFirstNonEmptyMessage = (
      messages: Record<string, string>
    ): string | null => {
      for (const key in messages) {
        if (messages[key].trim() !== '') {
          return messages[key]
        }
      }
      return null
    }

    const firstNonEmptyMessage = getFirstNonEmptyMessage(messages)
    if (firstNonEmptyMessage) {
      setMessage(firstNonEmptyMessage, false)
      return
    }
    const data = appendForm(inputsToValidate)

    postItem(
      `${url}?username=${user?.username}&sort=${sort}&limit=${page_size}&status=0`,
      data,
      setMessage,
      handleCloseForm
    )
  }

  return (
    <div className="relative">
      <div className="relative">
        <div id="tradingview-chart" ref={containerRef}></div>
      </div>
      <div className="flex w-full pt-10 justify-center mb-10">
        {!isLoading ? (
          <button onClick={handleOpenForm} className="f_btn custom">
            Place Trade
          </button>
        ) : (
          <button onClick={handleOpenForm} className="f_btn custom">
            Loading...
          </button>
        )}
      </div>

      {latestPrice && (
        <div className="w-full stat_card">
          <div className="overflow-auto mb-4">
            <table className="custom_table wide">
              <thead>
                <tr>
                  <th>S/N</th>
                  <th>Profit</th>
                  <th>Symbol</th>
                  <th>User</th>
                  <th>Take Profit</th>
                  <th>Stop Loss</th>
                  <th>Lot Size</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item, index) => {
                  const profit = profits[index] || 0

                  return (
                    <tr key={index}>
                      <td className="relative">
                        <div className="flex items-center">
                          {(currentPage - 1) * page_size + index + 1}
                        </div>
                      </td>
                      <td
                        className={
                          profit < 0 ? 'text-red-500' : 'text-green-600'
                        }
                      >
                        <div className="flex items-center">
                          <div className="w-6 h-auto mr-5">
                            <Image
                              loader={() =>
                                `${pat}/uploads/${item.walletSymbol}`
                              }
                              style={{ height: '100%', width: '100%' }}
                              src={`/${item.walletSymbol}`}
                              loading="lazy"
                              sizes="100vw"
                              className="w-6 h-auto"
                              width={0}
                              height={0}
                              alt="Symbol"
                            />
                          </div>
                          {formatMoney(profit)}
                        </div>
                      </td>
                      <td>
                        {item.symbol} <br /> {formatMoney(item.entry, '')}
                      </td>

                      <td>{item.username}</td>
                      <td>
                        {formatMoney(item.tpAmount)} <br />{' '}
                        {formatMoney(item.tp, '')}
                      </td>
                      <td>
                        {formatMoney(item.slAmount)} <br />
                        {formatMoney(item.sl, '')}
                      </td>
                      <td>{`${item.lotSize} ${item.type}`}</td>
                      <td>
                        <div>
                          {formatTimeTo12Hour(Number(item.time))}
                          <br /> {formatDate(Number(item.time))}
                        </div>
                      </td>
                      <td>
                        <div
                          onClick={() => closeTrade(item, index)}
                          className="custom_btn"
                        >
                          Close
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* <div className="flex items-center flex-wrap mb-3">
            {loading && (
              <button className="custom_btn line mr-4">
                <i className="bi bi-opencollective loading mr-2"></i>
                Loading
              </button>
            )}
          </div> */}

          <Pagination
            currentPage={currentPage}
            totalItems={count}
            pageSize={page_size}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="bg-[var(--info)] rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Place Trade</h2>

            <div className="relative mb-5">
              <div className="flex w-full justify-between">
                <label className="label" htmlFor="">
                  Select Trade Type
                </label>
              </div>
              <div
                onClick={() => setIsTypeTrade((e) => !e)}
                className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
              >
                {typeTrade}
                <i
                  className={`bi bi-caret-down-fill transition ml-3 ${
                    isTypeTrade ? 'rotate-180' : ''
                  }`}
                ></i>
              </div>

              {isTypeTrade && (
                <div className="drop_list max max-h-[200px] overflow-auto">
                  {tradeTypes.map((item, index) => (
                    <div
                      onClick={() => selectTradeType(item)}
                      key={index}
                      className="drop_list_item"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex w-full justify-between">
              <label className="block mb-1">Lot Size</label>
              <label className="block mb-1">
                {Number(stopLoss) > 0 &&
                  `Requires ${formatMoney(
                    calculateLoss(
                      lotSize,
                      Number(latestPrice),
                      Number(stopLoss),
                      typeTrade
                    )
                  )}`}
              </label>
            </div>

            <input
              type="number"
              value={lotSize || ''}
              onChange={(e) => {
                const value = parseFloat(e.target.value)
                setLotSize(value >= 0.01 ? value : 0.01)
              }}
              className="border p-2 w-full mb-4 form_input"
              placeholder="Enter Lot Size"
              min={0.01}
              step={0.01}
            />

            <label className="block mb-2">Stop Loss (SL)</label>
            <input
              type="number"
              value={stopLoss || 1}
              onChange={(e) => calculateSL(e)}
              className="form_input p-2 w-full mb-4"
              placeholder="Enter Stop Loss Price"
              min="1"
            />

            <label className="block mb-2">Take Profit (TP)</label>
            <input
              type="number"
              value={takeProfit || ''}
              onChange={(e) => setTakeProfit(parseFloat(e.target.value))}
              className="form_input p-2 w-full mb-4"
              placeholder="Enter Take Profit Price"
            />

            <div className="relative mb-5">
              <div className="flex w-full justify-between">
                <label className="label" htmlFor="">
                  Select Wallet
                </label>
                {wallet && (
                  <label htmlFor="">{formatMoney(wallet?.balance)}</label>
                )}
              </div>
              <div
                onClick={() => setIsWallet((e) => !e)}
                className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
              >
                {walletName}
                <i
                  className={`bi bi-caret-down-fill transition ml-3 ${
                    isWallet ? 'rotate-180' : ''
                  }`}
                ></i>
              </div>

              {isWallet && (
                <div className="drop_list max max-h-[200px] overflow-auto">
                  {walletResults.map((item, index) => (
                    <div
                      onClick={() => setWallet(item)}
                      key={index}
                      className="drop_list_item"
                    >
                      {item.walletName}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => handlePlaceTrade(typeTrade)}
                className="bg-green-500 text-white px-4 py-2 rounded shadow"
              >
                Place Trade
              </button>

              <button
                onClick={handleCloseForm}
                className="bg-gray-500 text-white px-4 py-2 rounded shadow"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TradingViewOrders
