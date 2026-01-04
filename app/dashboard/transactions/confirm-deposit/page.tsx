'use client'
import Aside from '@/components/Dashboard/Aside'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import PlanStore from '@/src/zustand/team/Plan'
import TransactionStore from '@/src/zustand/team/Transaction'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { appendForm } from '@/lib/helpers'
import { useAuthStore } from '@/src/zustand/authStore'
import WalletStore from '@/src/zustand/team/Wallet'
import { Wallet } from '@/src/interface/team/interface'
import { QRCodeCanvas } from 'qrcode.react'
import { useRouter } from 'next/navigation'
import CurrencyStore from '@/src/zustand/team/Currency'

const ConfirmDeposit: React.FC = () => {
  const [amount, setAmount] = useState(0)
  const [wallet, setWallet] = useState<Wallet>()
  const [source, setSource] = useState('Select Source')
  const [investment, setInvestment] = useState('normal')
  const [percent, setPercent] = useState(0)
  const [address, setAddress] = useState('')
  const [qrValue, setQrValue] = useState('')
  const { pat } = NavStore()
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [planId, setPlanId] = useState(0)
  const { walletData } = WalletStore()
  const { formData, getCurrency } = CurrencyStore()

  const { setForm, loading, postItem } = TransactionStore()
  const { plan, getPlan } = PlanStore()
  const { setMessage } = MessageStore()
  const { user } = useAuthStore()

  const url = '/transactions'
  const { getAWallet } = WalletStore()

  useEffect(() => {
    const query = window.location.search
    const walletId = Number(new URLSearchParams(query).get('walletId'))
    const amount = Number(new URLSearchParams(query).get('amount'))
    const currencyId = Number(new URLSearchParams(query).get('currencyId'))
    const planId = Number(new URLSearchParams(query).get('planId'))
    const from = String(new URLSearchParams(query).get('fromBalance'))
    const rPercent = Number(new URLSearchParams(query).get('probability'))
    setInvestment(String(new URLSearchParams(query).get('investmentType')))
    if (!rPercent) {
      setPercent(0)
    } else {
      setPercent(Number(new URLSearchParams(query).get('probability')))
    }
    setPlanId(planId)
    setSource(from)
    setAmount(amount)
    getAWallet(`/wallets/?id=${walletId}`, setMessage)
    getPlan(`/plans/?id=${planId}`, setMessage)
    getCurrency(`/currency/?id=${currencyId}`, setMessage)

    setQrValue('https://example.com/your-unique-string')
  }, [user])

  useEffect(() => {
    setWallet(walletData)
    setForm(`walletName`, walletData?.walletName)
    setForm(`walletId`, walletData?.id)
    setForm(`symbol`, walletData?.symbol)
    setForm(`picture`, walletData?.picture)
  }, [walletData])

  useEffect(() => {
    setAddress(formData.address)
    setQrValue(formData.address)
  }, [formData])

  const handleCopy = () => {
    if (inputRef.current) {
      navigator.clipboard.writeText(inputRef.current.value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const observe = () => {}

  const move = () => {
    router.push(`/dashboard`)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    if (!wallet) {
      setMessage('Please select wallet to continue.', false)
      return
    }

    if (source === 'Select Source') {
      setMessage('Please select investment source.', false)
      return
    }

    if (source === 'Yes' && Number(wallet.balance) < amount) {
      setMessage('Sorry! your wallet balance is insurfficient.', false)
      return
    }

    if (amount === 0) {
      setMessage('Please enter amount to continue.', false)
      return
    }

    if (plan && Number(plan.planMinimum) > amount) {
      setMessage(
        `The amount is less than plan minimum value: $${plan.planMinimum}`,
        false
      )
      return
    }

    if (
      plan &&
      Number(plan.planMaximum) !== 0 &&
      Number(plan.planMaximum) < amount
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
        value: walletData.walletName,
        rules: { blank: true },
        field: 'Wallet name field',
      },
      {
        name: 'walletId',
        value: walletData.id,
        rules: { blank: true },
        field: 'Wallet ID field',
      },
      {
        name: 'symbol',
        value: walletData.symbol,
        rules: { blank: true },
        field: 'Symbol field',
      },
      {
        name: 'investmentType',
        value: investment,
        rules: { blank: false },
        field: 'Investment type field',
      },
      {
        name: 'bonusPercent',
        value: percent,
        rules: { blank: false },
        field: 'Bonus Percent',
      },
      {
        name: 'picture',
        value: formData.picture,
        rules: { blank: false, maxSize: 3 },
        field: 'Picture file',
      },
      {
        name: 'amount',
        value: amount,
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
        value: source === 'Yes' ? true : false,
        rules: { blank: false },
        field: 'Source of fund',
      },
      {
        name: 'status',
        value: source === 'Yes' ? true : false,
        rules: { blank: false },
        field: 'Status',
      },

      {
        name: 'time',
        value: new Date().getTime(),
        rules: { blank: true, minLength: 2 },
        field: 'Time',
      },
      {
        name: 'planId',
        value: planId,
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
    e.preventDefault()
    const data = appendForm(inputsToValidate)

    await postItem(url, data, setMessage, move)
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Confirm Deposit</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            {source === 'No' && (
              <div className="flex flex-col items-center">
                <div className="stat_card">
                  {qrValue && <QRCodeCanvas value={qrValue} size={200} />}
                </div>

                <div className="relative stat_card w-full max-w-[320px] flex items-center">
                  {address !== '' && (
                    <input
                      ref={inputRef}
                      className="form_input w-full mr-3 p-2 border rounded"
                      type="text"
                      value={address}
                      onChange={observe}
                      placeholder="Enter text..."
                    />
                  )}
                  <i
                    className="bi bi-clipboard text-2xl text-[var(--custom)] cursor-pointer"
                    onClick={handleCopy}
                  ></i>
                  {copied && (
                    <div
                      className={`absolute bg-black text-[var(--custom)]  right-0  text-sm px-2 py-1 rounded animate-fadeOut z-30`}
                    >
                      Copied!
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="w-full stat_card mb-5">
              <div className="overflow-auto mb-4">
                <table className="custom_table sm">
                  <thead>
                    <tr>
                      <th>S/N</th>
                      <th>Name</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Plan Name</td>
                      <td>{plan.planName}</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>Plan Percent</td>
                      <td>{plan.planPercentage}%</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Plan Duration</td>
                      <td>{plan.planDuration}</td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>Amount</td>
                      <td>${amount}</td>
                    </tr>
                    <tr>
                      <td>5</td>
                      <td>Wallet</td>
                      <td>
                        <div className="flex items-center">
                          {walletData && (
                            <div className="w-6 h-auto mr-5">
                              {walletData.picture && (
                                <Image
                                  loader={() =>
                                    `${pat}/uploads/${walletData.picture}`
                                  }
                                  style={{ height: '100%', width: '100%' }}
                                  src={`${pat}/uploads/${walletData.picture}`}
                                  loading="lazy"
                                  sizes="100vw"
                                  className="w-6 h-auto"
                                  width={0}
                                  height={0}
                                  alt="Company"
                                />
                              )}
                            </div>
                          )}
                          {walletData.walletName}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td>Total Profit</td>
                      <td>
                        $
                        {(
                          0.01 *
                          amount *
                          Number(plan.planPercentage) *
                          Number(plan.planDuration)
                        ).toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td>7</td>
                      <td>Total Return</td>
                      <td>
                        $
                        {(
                          amount +
                          0.01 *
                            amount *
                            Number(plan.planPercentage) *
                            Number(plan.planDuration)
                        ).toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td>8</td>
                      <td>Investment Type</td>
                      <td>
                        {' '}
                        <span className="uppercase">{investment} </span>{' '}
                        Investment
                      </td>
                    </tr>
                    {investment === 'ai' && percent !== 0 && (
                      <tr>
                        <td>9</td>
                        <td>Bonus</td>
                        <td>
                          ~$
                          {(
                            amount *
                            0.01 *
                            Number(plan.planPercentage)
                          ).toFixed(2)}
                          <span className="ml-2">@{percent}% probability </span>{' '}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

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
                      <div className="custom_btn" onClick={handleSubmit}>
                        Submit
                      </div>
                      <div className="custom_btn" onClick={() => router.back()}>
                        Back
                      </div>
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

export default ConfirmDeposit
