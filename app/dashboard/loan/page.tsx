'use client'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import countries, { appendForm, formatDate } from '@/lib/helpers'
import Aside from '@/components/Dashboard/Aside'
import LoanStore from '@/src/zustand/users/Loan'
import { User } from '@/src/interface/team/interface'
import { useAuthStore } from '@/src/zustand/authStore'
import Tiptap from '@/components/Admin/Editor/TextEditor'

const RequestLoan: React.FC = () => {
  const [avatar, setAvatar] = useState<string | null>(null)
  const { formData, setForm, loading, updateItem, postItem, getALoan } =
    LoanStore()
  const { setMessage } = MessageStore()
  const [isEditing, setIsEditing] = useState(false)
  const url = '/loans/'
  const [userId, setUserId] = useState<number | null>(null)
  const { pat } = NavStore()
  const [gender, setGender] = useState('Select Gender')
  const [marritalStatus, setMarritalStatus] = useState('Select Marrital Status')
  const [isGender, setIsGender] = useState(false)
  const [isMarried, setIsMarried] = useState(false)
  const genders = ['Male', 'Female']
  const marritals = ['Single', 'Married']
  const IDs = ['International Passport', 'National ID Card']
  const [country, setCountry] = useState('Select Country')
  const [ID, setID] = useState('Select ID Type')
  const [content, setContent] = useState('')
  const [flag, setFlag] = useState('')
  const [isCountry, setIsCountry] = useState(false)
  const [isID, setIsID] = useState(false)
  const [user, setUser] = useState<User>()

  useEffect(() => {
    const user = useAuthStore.getState().user
    if (user) {
      setUser(user)
    }
    const query = window.location.search
    const id = new URLSearchParams(query).get('id')
    if (id !== null) {
      setUserId(Number(id))
      setIsEditing(true)
      getALoan(`${url}?id=${id}`, setMessage)
    } else {
      setUserId(Number(user?.id))
      getALoan(`${url}?username=${user?.username}`, setMessage)
    }
  }, [])

  useEffect(() => {
    setMarritalStatus(formData.marritalStatus)
  }, [formData.marritalStatus])
  useEffect(() => {
    if (formData.id) {
      setIsEditing(true)
      setID(formData.passport)
      setContent(formData.purpose)
    }
  }, [formData.id])

  useEffect(() => {
    setGender(formData.gender)
  }, [formData.gender])

  useEffect(() => {
    setCountry(formData.country)
  }, [formData.country])

  const select = (item: string) => {
    setGender(item)
    setIsGender((e) => !e)
  }

  const selectID = (item: string) => {
    setID(item)
    setIsID((e) => !e)
  }

  const selectStatus = (item: string) => {
    setMarritalStatus(item)
    setIsMarried((e) => !e)
  }

  const fillContent = (text: string) => {
    setContent(text)
    setForm('purpose', text)
  }

  const selectCountry = (name: string, flag: string) => {
    setFlag(flag)
    setIsCountry(false)
    setForm('country', name)
    setForm('countryFlag', flag)
    setCountry(name)
  }

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      const imageUrl = URL.createObjectURL(file)
      setAvatar(imageUrl)
      setForm('picture', file)
    }
  }

  const handleIDChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      setForm('IDCard', file)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof formData, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: 'dob',
        value: new Date(formData.dob).getTime(),
        rules: isEditing ? { blank: false } : { blank: true },
        field: 'Date of Birth',
      },
      {
        name: 'gender',
        value: gender,
        rules: { blank: true },
        field: 'Gender',
      },
      {
        name: 'marritalStatus',
        value: marritalStatus,
        rules: { blank: true },
        field: 'Marrital Status',
      },
      {
        name: 'purpose',
        value: content,
        rules: { blank: true, maxLenght: 10000 },
        field: 'Purpose',
      },
      {
        name: 'firstName',
        value: formData.firstName,
        rules: { blank: true, minLenght: 1 },
        field: 'First Name',
      },
      {
        name: 'middleName',
        value: formData.middleName,
        rules: { blank: true, minLenght: 1 },
        field: 'Middle Name',
      },
      {
        name: 'lastName',
        value: formData.lastName,
        rules: { blank: true, minLenght: 1 },
        field: 'Last Name',
      },
      {
        name: 'username',
        value: String(user?.username),
        rules: { blank: true },
        field: 'Username',
      },
      {
        name: 'userId',
        value: Number(userId),
        rules: { blank: false },
        field: 'User ID',
      },
      {
        name: 'time',
        value: Number(new Date().getTime()),
        rules: { blank: false },
        field: 'Time',
      },
      {
        name: 'email',
        value: String(user?.email),
        rules: { blank: true },
        field: 'Email ',
      },
      {
        name: 'phone',
        value: formData.phone,
        rules: { blank: true, minLenght: 8 },
        field: 'Phone Number',
      },
      {
        name: 'country',
        value: formData.country,
        rules: { blank: true },
        field: 'Country field',
      },
      {
        name: 'city',
        value: formData.city,
        rules: { blank: true, minLenght: 1 },
        field: 'City',
      },
      {
        name: 'address',
        value: formData.address,
        rules: { blank: true, minLenght: 5 },
        field: 'Address',
      },
      {
        name: 'nextKin',
        value: formData.nextKin,
        rules: { blank: true, minLenght: 1 },
        field: 'Next Kin',
      },
      {
        name: 'nextKinEmail',
        value: formData.nextKinEmail,
        rules: { blank: true, minLenght: 1 },
        field: 'Next of Kin Email',
      },
      {
        name: 'passport',
        value: ID,
        rules: { blank: true, minLenght: 1 },
        field: 'ID Type',
      },
      {
        name: 'amount',
        value: formData.amount,
        rules: { blank: true },
        field: 'Amount',
      },
      {
        name: 'IDCard',
        value: formData.IDCard,
        rules: isEditing
          ? { blank: false, maxSize: 3 }
          : { blank: true, maxSize: 3 },
        field: 'ID',
      },
      {
        name: 'nextKinPhone',
        value: formData.nextKinPhone,
        rules: { blank: true, minLenght: 8 },
        field: 'Next Kin Phone Number',
      },
      {
        name: 'countryFlag',
        value: flag,
        rules: { blank: false },
        field: 'Flag field',
      },

      {
        name: 'picture',
        value: formData.picture,
        rules: { blank: true, maxSize: 3 },
        field: 'Picture ',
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

    if (isEditing) {
      updateItem(`${url}?id=${userId}`, data, setMessage)
    } else {
      await postItem(`${url}`, data, setMessage)
    }
  }
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Loan Application</div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex flex-col items-center mb-5">
                <label
                  htmlFor="avatar-upload"
                  className="relative group cursor-pointer"
                >
                  <div className="w-24 h-24 rounded-full border-2 border-gray-300 overflow-hidden">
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
                    ) : formData.picture ? (
                      <Image
                        loader={() => `${pat}/uploads/${formData.picture}`}
                        style={{ height: '100%', width: '100%' }}
                        src={`/${formData.picture}`}
                        loading="lazy"
                        sizes="100vw"
                        className="object-cover"
                        width={0}
                        height={0}
                        alt="Kevin Rose"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full bg-[var(--custom-color)]">
                        <span className="text-white">Upload</span>
                      </div>
                    )}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-sm">Change</span>
                  </div>
                </label>
                <div className="text-center w-full mt-2">
                  Upload A Passport Photo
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

              <div className="flex flex-col items-center">
                <div className="grid-3 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      First Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter first name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Middle Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="middleName"
                      value={formData.middleName}
                      onChange={handleInputChange}
                      placeholder="Enter middle name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Last Name
                    </label>
                    <input
                      className="form_input"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter last name"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Date
                    </label>
                    <div className="flex justify-between">
                      {formData && formData.dob ? (
                        <>
                          <div className="form_input sm w-input mr-6 flex-1">
                            {isNaN(Number(formData.dob))
                              ? `${formatDate(formData.dob)}`
                              : formatDate(Number(formData.dob))}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="form_input sm w-input mr-6 flex-1">
                            Date of Birth
                          </div>
                        </>
                      )}

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="dob"
                          type="date"
                          onChange={handleInputChange}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Gender
                    </label>
                    <div
                      onClick={() => setIsGender((e) => !e)}
                      className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                    >
                      {gender}
                      <i
                        className={`bi bi-caret-down-fill transition ml-3 ${
                          isGender ? 'rotate-180' : ''
                        }`}
                      ></i>
                    </div>

                    {isGender && (
                      <div className="drop_list max max-h-[200px] overflow-auto">
                        {genders.map((item, index) => (
                          <div
                            onClick={() => select(item)}
                            key={index}
                            className="drop_list_item"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Marital Status
                    </label>
                    <div
                      onClick={() => setIsMarried((e) => !e)}
                      className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                    >
                      {marritalStatus}
                      <i
                        className={`bi bi-caret-down-fill transition ml-3 ${
                          isMarried ? 'rotate-180' : ''
                        }`}
                      ></i>
                    </div>

                    {isMarried && (
                      <div className="drop_list max max-h-[200px] overflow-auto">
                        {marritals.map((item, index) => (
                          <div
                            onClick={() => selectStatus(item)}
                            key={index}
                            className="drop_list_item"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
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

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      City
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter city"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Address
                    </label>
                    <input
                      className="form_input"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter address"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="nextKin"
                      value={formData.nextKin}
                      onChange={handleInputChange}
                      placeholder="Enter next of kin"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin Phone
                    </label>
                    <input
                      className="form_input"
                      name="nextKinPhone"
                      value={formData.nextKinPhone}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter next kin phone"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin Email
                    </label>
                    <input
                      className="form_input"
                      name="nextKinEmail"
                      value={formData.nextKinEmail}
                      onChange={handleInputChange}
                      type="email"
                      placeholder="Enter next kin email"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Username
                    </label>
                    <input
                      className="form_input"
                      name="username"
                      disabled
                      value={String(user?.username)}
                      onChange={handleInputChange}
                      type="email"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Email
                    </label>
                    <input
                      className="form_input"
                      name="email"
                      disabled
                      value={String(user?.email)}
                      onChange={handleInputChange}
                      type="email"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Phone Number
                    </label>
                    <input
                      className="form_input"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      type="tel"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="IDCard">
                      Upload your ID
                    </label>
                    <label className="custom_btn text-center">
                      <i className="bi bi-upload mr-2"></i>
                      Select ID Photo
                      <input
                        type="file"
                        id="IDCard"
                        className="hidden"
                        name="IDCard"
                        accept="image/*"
                        onChange={handleIDChange}
                      />
                    </label>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Select ID Card
                    </label>
                    <div
                      onClick={() => setIsID((e) => !e)}
                      className="flex py-2 rounded-[5px] cursor-pointer justify-between px-3 bg-[var(--secondary)]"
                    >
                      {ID}
                      <i
                        className={`bi bi-caret-down-fill transition ml-3 ${
                          isID ? 'rotate-180' : ''
                        }`}
                      ></i>
                    </div>

                    {isID && (
                      <div className="drop_list max max-h-[200px] overflow-auto">
                        {IDs.map((item, index) => (
                          <div
                            onClick={() => selectID(item)}
                            key={index}
                            className="drop_list_item"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Amount
                    </label>
                    <input
                      className="form_input"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter loan amount"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center w-full">
                  <label className="label" htmlFor="">
                    Write your purpose for loan request
                  </label>
                  <Tiptap
                    value={formData.purpose}
                    onChange={(content) => fillContent(content)}
                  />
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
          </div>
          <Aside />
        </div>
      </div>
    </>
  )
}

export default RequestLoan
