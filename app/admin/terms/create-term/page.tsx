'use client'
import Aside from '@/components/Admin/Aside'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { appendForm } from '@/lib/helpers'
import TermStore from '@/src/zustand/team/Term'
import Tiptap from '@/components/Admin/Editor/TextEditor'

const CreatePlan: React.FC = () => {
  const {
    termForm,
    setForm,
    resetForm,
    loading,
    updateItem,
    postItem,
    getTerm,
  } = TermStore()
  const { setMessage } = MessageStore()
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState<string>('')
  const url = '/terms'
  const [id, setId] = useState<number | null>(null)
  let itemId: number | null = null

  useEffect(() => {
    const query = window.location.search
    itemId = Number(new URLSearchParams(query).get('id'))

    const initialize = async () => {
      if (itemId !== 0 && itemId !== null) {
        setId(Number(itemId))
        setIsEditing(true)
        getTerm(`${url}/?id=${itemId}`, setMessage)
      } else {
        setId(null)
        setIsEditing(false)
        resetForm()
      }
    }

    initialize()
  }, [itemId])

  const fillContent = (text: string) => {
    setContent(text)
    setForm('content', text)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof termForm, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: 'title',
        value: termForm.title,
        rules: { blank: false },
        field: 'Title',
      },
      {
        name: 'category',
        value: termForm.category,
        rules: { blank: false },
        field: 'Category',
      },
      {
        name: 'content',
        value: content,
        rules: { blank: true },
        field: 'Content',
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
      updateItem(`${url}/?id=${id}`, data, setMessage)
    } else {
      await postItem(url, data, setMessage)
    }
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">
          {`${isEditing ? `Edit Term` : 'Create Term'}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Term Title
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="title"
                      value={termForm.title}
                      onChange={handleInputChange}
                      placeholder="Enter plan name "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Term Subitle
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="category"
                      value={termForm.category}
                      onChange={handleInputChange}
                      placeholder="Enter subtitle"
                    />
                  </div>
                </div>
              </div>
              <Tiptap
                value={termForm.content}
                onChange={(content) => fillContent(content)}
              />
              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-person-plus mr-2"></i>
                    Processing...
                  </div>
                ) : (
                  <></>
                )}
              </div>

              <div className="flex ">
                <div className="custom_btn" onClick={handleSubmit}>
                  Submit
                </div>

                <Link href={`/admin/plans`} className="custom_btn ml-auto">
                  Plans
                </Link>
              </div>
            </div>
          </div>
          <Aside />
        </div>
      </div>
    </>
  )
}

export default CreatePlan
