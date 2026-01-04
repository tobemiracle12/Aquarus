'use client'
import Aside from '@/components/Admin/Aside'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import BlogStore from '@/src/zustand/team/Blog'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { appendForm, formatDate } from '@/lib/helpers'
import Tiptap from '@/components/Admin/Editor/TextEditor'

const CreatePost: React.FC = () => {
  const { blog, setForm, loading, updateItem, postItem, getBlog, resetForm } =
    BlogStore()
  const { setMessage } = MessageStore()
  const [isEditing, setIsEditing] = useState(false)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const url = '/blog'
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
        getBlog(`${url}/?id=${itemId}`, setMessage)
      } else {
        setId(null)
        setIsEditing(false)
        resetForm()
      }
    }

    initialize()
  }, [itemId])

  const handleFileChange =
    (key: keyof typeof blog) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null
      setForm(key, file)
    }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof blog, value)
  }

  const fillContent = (text: string) => {
    setContent(text)
    setForm('content', text)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: 'writer',
        value: blog.writer,
        rules: { blank: false },
        field: 'Writer field',
      },
      {
        name: 'category',
        value: blog.category,
        rules: { blank: false },
        field: 'Category',
      },
      {
        name: 'postType',
        value: blog.postType,
        rules: { blank: false },
        field: 'Type field',
      },
      {
        name: 'subtitle',
        value: blog.subtitle,
        rules: { blank: false },
        field: 'Name field',
      },
      {
        name: 'employment',
        value: blog.employment,
        rules: { blank: false },
        field: 'Name field',
      },
      {
        name: 'title',
        value: blog.title,
        rules: { blank: true },
        field: 'Title field',
      },
      {
        name: 'content',
        value: content !== '' ? blog.content : blog.content,
        rules: { blank: false },
        field: 'Content field',
      },
      {
        name: 'time',
        value: new Date(blog.time).getTime(),
        rules: { blank: false },
        field: 'Date field',
      },
      {
        name: 'comin',
        value: blog.comin,
        rules: { blank: false },
        field: 'Source ',
      },
      {
        name: 'banner',
        value: blog.banner,
        rules: { blank: false, maxSize: 3 },
        field: 'Banner file',
      },
      {
        name: 'banner1',
        value: blog.banner1,
        rules: { blank: false, maxSize: 3 },
        field: 'Banner1 file',
      },
      {
        name: 'banner2',
        value: blog.banner2,
        rules: { blank: false, maxSize: 3 },
        field: 'Banner2 file',
      },
      {
        name: 'banner3',
        value: blog.banner3,
        rules: { blank: false, maxSize: 3 },
        field: 'Banner3 file',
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
                      Title
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="title"
                      value={blog.title}
                      onChange={handleInputChange}
                      placeholder="Enter title"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Subtitle
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="subtitle"
                      value={blog.subtitle}
                      onChange={handleInputChange}
                      placeholder="Enter subtitle "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Employment
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="employment"
                      value={blog.employment}
                      onChange={handleInputChange}
                      placeholder="Enter employment "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Category
                    </label>
                    <input
                      className="form_input"
                      name="category"
                      value={blog.category}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter category"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Writer
                    </label>
                    <input
                      className="form_input"
                      name="writer"
                      value={blog.writer}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter writer"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Type
                    </label>
                    <input
                      className="form_input"
                      name="postType"
                      value={blog.postType}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter type"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Source
                    </label>
                    <input
                      className="form_input"
                      name="comin"
                      value={blog.comin}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter source"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Date
                    </label>
                    <div className="flex justify-between">
                      <div className="form_input sm w-input mr-6 flex-1">
                        {blog.time
                          ? `${formatDate(blog.time)}`
                          : `Set Date & Time`}
                      </div>

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="time"
                          type="date"
                          onChange={handleInputChange}
                        />
                      </label>
                    </div>
                  </div>
                  {/* <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Coming
                    </label>
                    <input
                      className="form_input"
                      name="comin"
                      value={blog.comin}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Enter coming"
                    />
                  </div> */}
                </div>
              </div>

              <Tiptap
                value={blog.content}
                onChange={(content) => fillContent(content)}
              />

              <div className="flex ">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-person-plus mr-2"></i>
                    Processing...
                  </div>
                ) : (
                  <>
                    <div className="flex w-full flex-wrap">
                      <label htmlFor="picture" className="custom_btn mr-3">
                        <input
                          className="file_input"
                          type="file"
                          name="banner"
                          id="picture"
                          accept="image/*"
                          onChange={handleFileChange('banner')}
                        />
                        <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                        Banner
                      </label>
                      <label htmlFor="picture1" className="custom_btn mr-3">
                        <input
                          className="file_input"
                          type="file"
                          name="banner1"
                          id="picture1"
                          accept="image/*"
                          onChange={handleFileChange('banner1')}
                        />
                        <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                        Banner1
                      </label>
                      <label htmlFor="picture2" className="custom_btn mr-3">
                        <input
                          className="file_input"
                          type="file"
                          name="banner2"
                          id="picture2"
                          accept="image/*"
                          onChange={handleFileChange('banner2')}
                        />
                        <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                        Banner2
                      </label>
                      <label htmlFor="picture3" className="custom_btn mr-3">
                        <input
                          className="file_input"
                          type="file"
                          name="banner3"
                          id="picture3"
                          accept="image/*"
                          onChange={handleFileChange('banner3')}
                        />
                        <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                        Banner3
                      </label>
                      <div
                        className="custom_btn mr-auto"
                        onClick={handleSubmit}
                      >
                        Submit
                      </div>

                      <Link href={`/admin/pages/posts`} className="custom_btn ">
                        Posts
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

export default CreatePost
