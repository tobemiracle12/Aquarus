'use client'

import { formatMoney } from '@/lib/helpers'
import { useAuthStore } from '@/src/zustand/authStore'
import { MessageStore } from '@/src/zustand/msgStore'
import ActiveDepositStore from '@/src/zustand/team/ActiveDeposit'
import WalletStore from '@/src/zustand/team/Wallet'
import { useEffect, useState } from 'react'

const CardStats: React.FC = () => {
  const { walletResults } = WalletStore()
  const [pend, setPend] = useState(0)
  const [active, setActive] = useState(0)
  const [balance, setBalance] = useState(0)
  const url = '/transactions/active-deposits/'
  const { getItems, results } = ActiveDepositStore()
  const { user } = useAuthStore()
  const { setMessage } = MessageStore()

  useEffect(() => {
    let active = 0
    let pend = 0
    let bal = 0
    for (let i = 0; i < walletResults.length; i++) {
      const el = walletResults[i]
      active = active + Number(el.activeDeposit)
      pend = pend + Number(el.pendingWithdrawal)
      bal = bal + Number(el.balance)
    }
    setPend(pend)
    setBalance(bal)
  }, [walletResults])

  useEffect(() => {
    const params = `?limit=50&username=${user?.username}`
    getItems(`${url}${params}`, setMessage)
  }, [user])

  useEffect(() => {
    for (let i = 0; i < results.length; i++) {
      const el = results[i]

      setActive((prev) => prev + el.amount)
    }
  }, [results])
  return (
    <>
      <div className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-4 mb-5">
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Total Balance</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(Number(balance))}
              </div>
            </div>
            <div className="rounded-full bg-[var(--custom)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-wallet text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +10
            </div>
            Sum wallet balance.
          </div>
        </div>
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Active Deposits</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(active)}
              </div>
            </div>
            <div className="rounded-full bg-[var(--success)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-coin text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +5%
            </div>
            Total active deposits
          </div>
        </div>
        <div className="card_stat">
          <div className="flex justify-between">
            <div>
              <div className="text-[18px] mb-1">Pending Withdrawal</div>
              <div className="text-[22px] text-[var(--primary-text)] font-semibold">
                {formatMoney(pend)}
              </div>
            </div>
            <div className="rounded-full bg-[var(--blood)] flex justify-center items-center w-12 h-12 text-[var(--primary-text)]">
              <i className="bi bi-cash-coin text-xl font-bold"></i>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex items-center text-[var(--success)] mr-3">
              <i className="bi bi-caret-up-fill mr-2"></i> +5%
            </div>
            Total pending withdrawal
          </div>
        </div>
      </div>
    </>
  )
}

export default CardStats
