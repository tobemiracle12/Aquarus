'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import UserStore from '@/src/zustand/team/User'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { formatMoney } from '@/lib/helpers'
import WalletStore from '@/src/zustand/team/Wallet'
import { useAuthStore } from '@/src/zustand/authStore'

const SetWallet: React.FC = () => {
  const { loading, postItem } = UserStore()
  const { setMessage } = MessageStore()
  const url = '/wallets/'
  const { pat } = NavStore()
  const { getWallets, walletResults } = WalletStore()
  const { user } = useAuthStore()

  const [username, setUsername] = useState('')

  useEffect(() => {
    const query = window.location.search
    const username = new URLSearchParams(query).get('username')
    if (username !== null) {
      setUsername(username)
      getWallets(`${url}?username=${username}`, setMessage)
    } else {
      getWallets(`${url}?username=${user?.username}`, setMessage)
      if (user) {
        setUsername(user?.username)
      }
    }
  }, [user])

  const handleWalletAddressChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newWalletAddress = event.target.value
    WalletStore.getState().updateWalletAddress(index, newWalletAddress)
  }

  const handleSubmit = async () => {
    const form = new FormData()
    form.append('results', JSON.stringify(walletResults))

    await postItem(`${url}?username=${username}`, form, setMessage)
  }
  return (
    <>
      <div className="w-full stat_card mb-5">
        <div className="flex justify-center">
          <div className="grid-2 grid-lay w-full">
            {walletResults.map((item, index) => (
              <div key={index} className="flex flex-col">
                <div className="flex items-center mb-1">
                  <div className="w-6 h-6 text-[var(--primary-text)] mr-3">
                    <Image
                      loader={() => `${pat}/uploads/${item.picture}`}
                      style={{ height: '100%', width: '100%' }}
                      src={`${pat}/uploads/${item.picture}`}
                      loading="lazy"
                      sizes="100vw"
                      className="w-6 h-auto"
                      width={0}
                      height={0}
                      alt="Kevin Rose"
                    />
                  </div>
                  <label className="label" htmlFor="">
                    {item.walletName}
                  </label>
                  <div className="ml-auto">
                    {formatMoney(Number(item.balance))}
                  </div>
                </div>
                <input
                  className="form_input"
                  type="text"
                  name="walletAddress"
                  value={item.walletAddress}
                  onChange={(e) => handleWalletAddressChange(index, e)}
                  placeholder="Enter wallet address"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          {loading ? (
            <div className="custom_btn ">
              <i className="bi bi-person-plus mr-2"></i>
              Processing...
            </div>
          ) : (
            <div className="custom_btn" onClick={handleSubmit}>
              Submit
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default SetWallet
