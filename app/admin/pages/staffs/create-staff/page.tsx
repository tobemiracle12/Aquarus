'use client'
import Aside from '@/components/Admin/Aside'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import StaffStore from '@/src/zustand/team/Staff'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { appendForm } from '@/lib/helpers'
import Tiptap from '@/components/Admin/Editor/TextEditor'

const CreateStaff: React.FC = () => {
  const {
    formData,
    setForm,
    loading,
    updateItem,
    postItem,
    getStaff,
    resetForm,
  } = StaffStore()
  const { setMessage } = MessageStore()
  const [isEditing, setIsEditing] = useState(false)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const url = '/staffs'
  const [id, setId] = useState<number | null>(null)
  let itemId: number | null = null
  const [content, setContent] = useState<string>('')

  useEffect(() => {
    const query = window.location.search
    itemId = Number(new URLSearchParams(query).get('id'))

    const initialize = async () => {
      if (itemId !== 0 && itemId !== null) {
        setId(Number(itemId))
        setIsEditing(true)
        getStaff(`${url}/?id=${itemId}`, setMessage)
      } else {
        setId(null)
        setIsEditing(false)
        resetForm()
      }
    }

    initialize()
  }, [itemId])

  const handleFileChange =
    (key: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null
      setForm(key, file)
    }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof formData, value)
  }

  const fillContent = (text: string) => {
    setContent(text)
    setForm('quote', text)
    if (content) {
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: 'name',
        value: formData.name,
        rules: { blank: true },
        field: 'Name field',
      },
      {
        name: 'picture',
        value: formData.picture,
        rules: { blank: true },
        field: 'Picture field',
      },
      {
        name: 'position',
        value: formData.position,
        rules: { blank: true },
        field: 'Comin field',
      },
      {
        name: 'quote',
        value: formData.quote,
        rules: { blank: false },
        field: 'Type field',
      },
      {
        name: 'email',
        value: formData.email,
        rules: { blank: false },
        field: 'Type field',
      },
      {
        name: 'staffType',
        value: formData.staffType,
        rules: { blank: false },
        field: 'Type field',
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
      updateItem(
        `${url}/?id=${id}&limit=${page_size}&sort=${sort}`,
        data,
        setMessage
      )
    } else {
      await postItem(url, data, setMessage)
    }
  }
  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit Post` : 'Create Post'}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter Name"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Position
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleInputChange}
                      placeholder="Enter position "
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
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter email"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Staff Type
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="staffType"
                      value={formData.staffType}
                      onChange={handleInputChange}
                      placeholder="Enter staff type"
                    />
                  </div>
                </div>
              </div>

              <Tiptap
                value={formData.quote}
                onChange={(content) => fillContent(content)}
              />

              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-opencollective loading mr-2"></i>
                    Processing...
                  </div>
                ) : (
                  <>
                    <div className="flex ">
                      <label htmlFor="picture" className="custom_btn mr-3">
                        <input
                          className="file_input"
                          type="file"
                          name="picture"
                          id="picture"
                          accept="image/*"
                          onChange={handleFileChange('picture')}
                        />
                        <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                        Picture
                      </label>
                      <div className="custom_btn" onClick={handleSubmit}>
                        Submit
                      </div>

                      <Link
                        href={`/admin/pages/staffs`}
                        className="custom_btn ml-auto"
                      >
                        Staffs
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

export default CreateStaff
