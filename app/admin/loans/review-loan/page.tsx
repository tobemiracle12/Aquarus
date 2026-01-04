'use client'
import Image from 'next/image'
import { useEffect } from 'react'
import { MessageStore, NavStore } from '@/src/zustand/msgStore'
import { formatDate } from '@/lib/helpers'
import LoanStore from '@/src/zustand/users/Loan'
import Tiptap from '@/components/Admin/Editor/TextEditor'
import Link from 'next/link'
import Aside from '@/components/Admin/Aside'

const RequestLoan: React.FC = () => {
  const { formData, setForm, getALoan } = LoanStore()
  const { setMessage } = MessageStore()
  const url = '/loans/'
  const { pat } = NavStore()

  useEffect(() => {
    const query = window.location.search
    const id = new URLSearchParams(query).get('id')
    if (id !== null) {
      getALoan(`${url}?id=${id}&admin`, setMessage)
    }
  }, [])

  const fillContent = (text: string) => {
    setForm('purpose', text)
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
                    {formData.picture ? (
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
                </label>
              </div>

              <div className="flex flex-col items-center">
                <div className="grid-3 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      First Name
                    </label>
                    <div className="form_input">{formData.firstName}</div>
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Middle Name
                    </label>
                    <div className="form_input">{formData.middleName}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Last Name
                    </label>
                    <div className="form_input">{formData.lastName}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      DOB
                    </label>
                    <div className="form_input">
                      {formatDate(Number(formData.dob))}
                    </div>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Gender
                    </label>
                    <div className="form_input">{formData.gender}</div>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Marital Status
                    </label>
                    <div className="form_input">{formData.marritalStatus}</div>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      Country Name
                    </label>
                    <div className="form_input">{formData.country}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      City
                    </label>
                    <div className="form_input">{formData.city}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Address
                    </label>
                    <div className="form_input">{formData.address}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin
                    </label>
                    <div className="form_input">{formData.nextKin}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin Phone
                    </label>
                    <div className="form_input">{formData.nextKinPhone}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Next of Kin Email
                    </label>
                    <div className="form_input">{formData.nextKinEmail}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Username
                    </label>
                    <div className="form_input">{formData.username}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Email
                    </label>
                    <div className="form_input">{formData.email}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Phone Number
                    </label>
                    <div className="form_input">{formData.phone}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="IDCard">
                      ID Card
                    </label>
                    <Link
                      href={`${pat}/uploads/${formData.IDCard}`}
                      target="_blank"
                      className="custom_btn text-center"
                    >
                      <i className="bi bi-upload mr-2"></i>
                      View ID Photo
                    </Link>
                  </div>

                  <div className="relative">
                    <label className="label" htmlFor="">
                      ID Type
                    </label>
                    <div className="form_input">{formData.passport}</div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Amount
                    </label>
                    <div className="form_input">{formData.amount}</div>
                  </div>
                </div>

                <div className="flex flex-col justify-center w-full">
                  <label className="label" htmlFor="">
                    Application Purpose
                  </label>
                  <Tiptap
                    value={formData.purpose}
                    onChange={(content) => fillContent(content)}
                  />
                </div>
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
