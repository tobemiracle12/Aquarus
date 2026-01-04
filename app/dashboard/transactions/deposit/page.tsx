'use client'
import Aside from '@/components/Dashboard/Aside'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import PlanStore from '@/src/zustand/team/Plan'
import TransactionStore from '@/src/zustand/team/Transaction'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { useAuthStore } from '@/src/zustand/authStore'
import Wallets from '@/components/Dashboard/Wallets'
import WalletStore from '@/src/zustand/team/Wallet'
import { Plan, TradeView, Wallet } from '@/src/interface/team/interface'
import Plans from '@/components/Dashboard/Plans'
import { useRouter } from 'next/navigation'
// import CompanyStore from '@/src/zustand/team/Company'
import SuggestionStore from '@/src/zustand/team/Suggestion'
import { formatTimeTo12Hour } from '@/lib/helpers'

const Deposit: React.FC = () => {
  const router = useRouter()
  // const [isAI, setIsAI] = useState(false)
  const [isWallet, setIsWallet] = useState(false)
  const [isSuggestions, setIsSuggestions] = useState(false)
  const [wallet, setWallet] = useState<Wallet>()
  const [newWallet, setNewWallet] = useState('Select Source')
  const [currencyId, setCurrencyId] = useState(0)
  // const [sources, setNewWallet] = useState("Select Source");
  const [view, setView] = useState<TradeView>()
  const { suggestions } = SuggestionStore()
  const [plan, setPlan] = useState<Plan>()
  const { walletResults } = WalletStore()
  const [daily, setDaily] = useState(0)
  const [weekly, setWeekly] = useState(0)
  const [montly, setMontly] = useState(0)
  const { formData, setForm, loading } = TransactionStore()
  // const { results } = CompanyStore()
  const { planResults } = PlanStore()
  const { setMessage } = MessageStore()
  const { user } = useAuthStore()

  const sources = ['Yes', 'No']

  useEffect(() => {
    if (suggestions.length > 0) {
      const now = new Date()
      const today = now.getDay()

      const currentMinutes = now.getHours() * 60 + now.getMinutes()

      const matchingSchedules = suggestions.filter((schedule) => {
        if (Number(schedule.day) !== today) return false

        const fromDate = new Date(Number(schedule.timeFrom))
        const toDate = new Date(Number(schedule.timeTo))

        const fromMinutes = fromDate.getHours() * 60 + fromDate.getMinutes()
        const toMinutes = toDate.getHours() * 60 + toDate.getMinutes()

        return currentMinutes >= fromMinutes && currentMinutes <= toMinutes
      })
      setView(matchingSchedules[0])
    }
  }, [suggestions])

  useEffect(() => {
    const item = walletResults.find((e) => e.isChecked)
    setWallet(item)
    setForm(`walletName`, item?.walletName)
    setForm(`walletId`, item?.id)
    setForm(`symbol`, item?.symbol)
    setForm(`picture`, item?.picture)
    setCurrencyId(Number(item?.currencyId))
  }, [walletResults])

  useEffect(() => {
    const item = planResults.find((e) => e.isActive)
    if (item) {
      setPlan(item)
    }
  }, [planResults])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (formData.planName === ``) {
      setMessage(`Please first select a plan to continue`, false)
      e.target.value = `0`
      return
    }
    const { name, value } = e.target
    setForm(name as keyof typeof formData, value)
    setDaily(Number(value) * formData.percent)
    setWeekly(Number(value) * formData.percent * 7)
    setMontly(Number(value) * formData.percent * 30)
  }

  const handleProceed = () => {
    if (!plan || plan.id === 0) {
      setMessage('Please select plan to continue.', false)
      return
    }

    if (!wallet) {
      setMessage('Please select wallet to continue.', false)
      return
    }

    if (newWallet === 'Select Source') {
      setMessage('Please select investment source.', false)
      return
    }

    if (newWallet === 'Yes' && Number(wallet.balance) < formData.amount) {
      setMessage('Sorry! your wallet balance is insurfficient.', false)
      return
    }

    if (formData.amount === 0) {
      setMessage('Please enter amount to continue.', false)
      return
    }

    if (plan && Number(plan.planMinimum) > formData.amount) {
      setMessage(
        `The amount is less than plan minimum value: $${plan.planMinimum}`,
        false
      )
      return
    }

    if (
      plan &&
      Number(plan.planMaximum) !== 0 &&
      Number(plan.planMaximum) < formData.amount
    ) {
      setMessage(
        `The amount is greater than plan maximum value: $${plan.planMaximum}`,
        false
      )
      return
    }

    const inputsToValidate = [
      {
        name: 'walletName',
        value: formData.walletName,
        rules: { blank: true },
        field: 'Wallet name field',
      },
      {
        name: 'walletId',
        value: formData.walletId,
        rules: { blank: true },
        field: 'Wallet ID field',
      },
      {
        name: 'symbol',
        value: formData.symbol,
        rules: { blank: true },
        field: 'Symbol field',
      },
      {
        name: 'picture',
        value: formData.picture,
        rules: { blank: false, maxSize: 3 },
        field: 'Picture file',
      },
      {
        name: 'amount',
        value: formData.amount,
        rules: { blank: true },
        field: 'Amount',
      },
      {
        name: 'username',
        value: String(user?.username),
        rules: { blank: true, minLength: 2 },
        field: 'Username',
      },
      {
        name: 'transactionType',
        value: 'Deposit',
        rules: { blank: true, minLength: 2 },
        field: 'Transaction type',
      },
      {
        name: 'fromBalance',
        value: newWallet === 'Yes' ? true : false,
        rules: { blank: false },
        field: 'Source of fund',
      },

      {
        name: 'time',
        value: new Date().getTime(),
        rules: { blank: true, minLength: 2 },
        field: 'Time',
      },
      {
        name: 'planId',
        value: Number(plan?.id),
        rules: { blank: true },
        field: 'Plan ID',
      },
      {
        name: 'userId',
        value: Number(user?.id),
        rules: { blank: false },
        field: 'User ID',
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

    if (view) {
      setIsSuggestions(true)
    } else {
      setIsSuggestions(false)
      handleSubmit()
    }
  }

  const handleSubmit = async () => {
    router.push(
      `/dashboard/transactions/confirm-deposit/?bonus=10&probability=${view?.percent}&planId=${plan?.id}&currencyId=${currencyId}&amount=${formData.amount}&walletId=${wallet?.id}&fromBalance=${newWallet}`
    )
    // router.push(
    //   `/dashboard/transactions/confirm-deposit/?bonus=10&probability=${
    //     view?.percent
    //   }&investmentType=${isAI ? 'ai' : 'normal'}&planId=${
    //     plan?.id
    //   }&currencyId=${currencyId}&amount=${formData.amount}&walletId=${
    //     wallet?.id
    //   }&fromBalance=${newWallet}`
    // )
  }

  return (
    <>
      {isSuggestions && view && (
        <div className="fixed px-[10px] w-full top-0 left-0 h-full bg-black/20 flex justify-center items-center overflow-y-auto py-3 z-30">
          <div className="stat_card max-w-[500px]">
            <div className="flex items-start mb-3">
              <div className="min-w-[100px]">Title: </div>
              <div className="title">{view.title} </div>
            </div>
            <div className="flex items-start mb-3">
              <div className="min-w-[100px]">Percentage: </div>
              <div className="title">{view.percent}% </div>
            </div>
            {/* <div className="flex items-start mb-3">
              <div className="min-w-[100px]">Day: </div>
              <div className="title">
                {view.day && days[view.day].day}{" "}
              </div>
            </div> */}
            <div className="flex items-start mb-3">
              <div className="min-w-[100px]">Duration: </div>
              <div className="title">
                {formatTimeTo12Hour(Number(view.timeFrom))} -{' '}
                {formatTimeTo12Hour(Number(view.timeTo))}{' '}
              </div>
            </div>
            <div className="flex items-start mb-5">
              <div className="form_input w-full">{view.content} </div>
            </div>
            <div className="flex justify-between w-full">
              <div className="custom_btn" onClick={handleSubmit}>
                Proceed
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Make Deposit</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            Select from your wallet for reinvestment
            <Wallets />
            Select plan below
            <Plans />
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Amount
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="amount"
                      value={formData.amount}
                      placeholder="Enter amount "
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Are you reinvesting?
                    </label>
                    <div
                      onClick={() => setIsWallet((e) => !e)}
                      className="form_input cursor-pointer"
                    >
                      {newWallet}{' '}
                      <i
                        className={`bi bi-caret-down-fill ml-auto ${
                          isWallet ? 'active' : ''
                        }`}
                      ></i>
                    </div>
                    {isWallet && (
                      <div className="drop_list">
                        {sources.map((item, index) => (
                          <div
                            onClick={() => {
                              setNewWallet(item)
                              setIsWallet((e) => !e)
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between">
                    <div className="flex-1 text-center">
                      <div className="mb-1">${(0.01 * daily).toFixed(2)}</div>
                      <div>Daily</div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="mb-1">${(0.01 * weekly).toFixed(2)}</div>
                      <div>Weekly</div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="mb-1">${(0.01 * montly).toFixed(2)}</div>
                      <div>Monthly</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* {results && results[0] && (
                <div
                  className={`rounded-[10px] mb-5 border-l py-3 px-5 bg-[var(--secondary)] ${
                    isAI
                      ? 'border-secondary text-secondary'
                      : 'border-custom text-custom'
                  } `}
                >
                  {isAI ? results[0].ai : results[0].normal}
                </div>
              )} */}
              {/* Select investment type
              <div className="flex mb-5">
                <>
                  <div
                    className="custom_btn mr-5"
                    onClick={() => setIsAI(false)}
                  >
                    Normal Investment
                  </div>
                  <div
                    className="custom_btn active"
                    onClick={() => setIsAI(true)}
                  >
                    AI Investment
                  </div>
                </>
              </div> */}
              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-opencollective spin text-lg mr-3 animate-spin"></i>
                    Processing...
                  </div>
                ) : (
                  <>
                    {' '}
                    <div className="flex justify-between w-full">
                      <div className="custom_btn" onClick={handleProceed}>
                        Proceed
                      </div>

                      <Link
                        href={`/dashboard/transactions`}
                        className="custom_btn ml-auto"
                      >
                        Transactions
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  )
}

export default Deposit
