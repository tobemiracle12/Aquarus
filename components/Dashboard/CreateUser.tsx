'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import UserStore from '@/src/zustand/team/User'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { useAuthStore } from '@/src/zustand/authStore'
import countries, { appendForm } from '@/lib/helpers'
import ReviewStore from '@/src/zustand/team/Review'

const CreateUser: React.FC = () => {
  const [avatar, setAvatar] = useState<string | null>(null)
  const { loading, updateMe } = UserStore()
  const { reviewForm, getOneReview } = ReviewStore()
  const { setMessage } = MessageStore()
  const [isCountry, setIsCountry] = useState(false)
  const [fullName, setFullName] = useState('')
  const [country, setCountry] = useState('Select Country')
  const [flag, setFlag] = useState('')
  const [picture, setPicture] = useState<File | null>(null)
  const url = '/users/'
  const { pat } = NavStore()
  const { user } = useAuthStore()

  useEffect(() => {
    if (user) {
      getOneReview(`/reviews/?username=${user.username}`, setMessage)
      setFullName(String(user.fullName))
      setReview(reviewForm.content)
    }
  }, [user])

  useEffect(() => {
    setReview(reviewForm.content)
    setRating(Number(reviewForm.rating))
    setCountry(reviewForm.country)
    setFullName(reviewForm.name)
    setFlag(reviewForm.flag)
  }, [reviewForm])

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      setPicture(file)
      const imageUrl = URL.createObjectURL(file)
      setAvatar(imageUrl)
    }
  }

  const [review, setReview] = useState('')
  const [rating, setRating] = useState<number | ''>('')

  const handleReviewChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReview(e.target.value)
  }

  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const numericValue =
      value === '' ? '' : Math.max(1, Math.min(5, Number(value))) // Ensures rating is between 1-5
    setRating(numericValue)
  }

  const handleFullName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFullName(value)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log(e)
  }

  const selectCountry = (name: string, flag: string) => {
    setFlag(flag)
    setIsCountry(false)
    setCountry(name)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    if (Number(rating) > 0 || review.trim().length > 0) {
      if (flag === '') {
        setMessage('Please select country to continue.', false)
        return
      }
      if (review.length < 25) {
        setMessage('Review should be at least 25 characters long.', false)
        return
      }
      if (fullName.trim().length < 4) {
        setMessage('Fullname should be at least 4 characters long.', false)
        return
      }
    }
    const inputsToValidate = [
      {
        name: 'flag',
        value: flag,
        rules: { blank: false },
        field: 'Flag',
      },
      {
        name: 'country',
        value: country,
        rules: { blank: false },
        field: 'Country',
      },
      {
        name: 'rating',
        value: rating,
        rules: { blank: false },
        field: 'Rating',
      },
      {
        name: 'review',
        value: review,
        rules: { blank: false },
        field: 'Review',
      },
      {
        name: 'fullName',
        value: fullName,
        rules: { blank: false },
        field: 'Full Name',
      },
      {
        name: 'username',
        value: String(user?.username),
        rules: { blank: false },
        field: 'Username',
      },
      {
        name: 'picture',
        value: picture,
        rules: { blank: false, maxSize: 3 },
        field: 'Picture banner',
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

    updateMe(`${url}update-me/?id=${user?.id}`, data, setMessage)
  }
  return (
    <>
      <div className="w-full stat_card mb-5">
        <div className="flex flex-col items-center mb-5">
          <label
            htmlFor="avatar-upload"
            className="relative group cursor-pointer"
          >
            <div className="w-24 bg-[var(--secondary)] h-24 rounded-full border-2 border-gray-300 overflow-hidden">
              {avatar ? (
                <Image
                  loader={() => `${avatar}`}
                  style={{ height: '100%', width: '100%' }}
                  src={`${avatar}`}
                  loading="lazy"
                  sizes="100vw"
                  className="object-cover"
                  width={0}
                  height={0}
                  alt="Kevin Rose"
                />
              ) : user?.picture ? (
                <Image
                  loader={() => `${pat}/uploads/${user.picture}`}
                  style={{ height: '100%', width: '100%' }}
                  src={`${pat}/uploads/${user.picture}`}
                  loading="lazy"
                  sizes="100vw"
                  className="object-cover"
                  width={0}
                  height={0}
                  alt="Kevin Rose"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-[var(--custom-color)]">
                  <span className="page_title">Upload</span>
                </div>
              )}
            </div>

            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-sm">Change</span>
            </div>
          </label>
          <div className="text-center w-full mt-2">
            Upload A Profile Picture
          </div>
          <input
            type="file"
            id="avatar-upload"
            className="hidden"
            name="picture"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <div className="flex justify-center flex-col">
          {user && (
            <div className="grid-3 grid-lay w-full">
              <div className="flex flex-col">
                <label className="label" htmlFor="">
                  Username
                </label>
                <input
                  className="form_input"
                  type="text"
                  name="username"
                  disabled
                  value={user?.username}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex flex-col">
                <label className="label" htmlFor="">
                  Email
                </label>
                <input
                  className="form_input"
                  type="text"
                  name="email"
                  disabled
                  value={user?.email}
                  onChange={handleInputChange}
                  placeholder="Enter email "
                />
              </div>
              <div className="flex flex-col">
                <label className="label" htmlFor="">
                  Total Balance
                </label>
                <input
                  className="form_input"
                  name="password"
                  value={Number(user?.totalBalance)}
                  onChange={handleInputChange}
                  type="number"
                  placeholder="Enter password"
                />
              </div>
            </div>
          )}

          <div className="flex w-full flex-col items-center mb-5">
            <div className="w-full max-w-[500px]">
              <div className="flex justify-between items-end mb-2">
                <label className="label" htmlFor="">
                  Write a review
                </label>
                <div className="flex items-end">
                  Rating{' '}
                  <input
                    value={rating}
                    onChange={handleRatingChange}
                    type="number"
                    className="form_input ml-2 w-[70px]"
                  />
                </div>
              </div>
              <textarea
                value={review}
                onChange={handleReviewChange}
                className="form_input w-full mb-3"
                name=""
                id=""
              ></textarea>

              <div className="grid-2 grid-lay w-full">
                <div className="flex flex-col">
                  <label className="label" htmlFor="">
                    Full Name
                  </label>
                  <input
                    className="form_input"
                    type="text"
                    name="fullName"
                    value={fullName}
                    onChange={handleFullName}
                  />
                </div>
                <div className="relative">
                  <label className="label" htmlFor="">
                    Country Name
                  </label>
                  <div
                    onClick={() => setIsCountry((e) => !e)}
                    className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                  >
                    {country}
                    <i
                      className={`bi bi-caret-down-fill transition ml-3 ${
                        isCountry ? 'rotate-180' : ''
                      }`}
                    ></i>
                  </div>

                  {isCountry && (
                    <div className="drop_list max max-h-[200px] overflow-auto">
                      {countries.map((item, index) => (
                        <div
                          onClick={() => selectCountry(item.name, item.flag)}
                          key={index}
                          className="drop_list_item"
                        >
                          {item.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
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

export default CreateUser
