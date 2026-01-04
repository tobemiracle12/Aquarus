'use client'
import Aside from '@/components/Admin/Aside'
import { useEffect, useState } from 'react'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { formatTimeTo12Hour } from '@/lib/helpers'
import SuggestionStore from '@/src/zustand/team/Suggestion'
import { TradeView } from '@/src/interface/team/interface'

const Suggestion: React.FC = () => {
  const { formData, suggestions, setForm, loading, updateItem, resetForm } =
    SuggestionStore()
  const { setMessage } = MessageStore()
  const [items, addViews] = useState<TradeView[]>([])
  const [day, setDay] = useState({
    day: 'Select Day',
    index: 0,
  })
  const [isEditing, setIsEditing] = useState(false)
  const [isEditingIndex, setIsEditingIndex] = useState(0)
  const [isDay, setIsDay] = useState(false)
  const [page_size] = useState(20)
  const [sort] = useState('-time')
  const url = '/company/suggestion'

  const [days] = useState([
    { day: 'Sunday', index: 0 },
    { day: 'Monday', index: 1 },
    { day: 'Tuesday', index: 2 },
    { day: 'Wednesday', index: 3 },
    { day: 'Thursday', index: 4 },
    { day: 'Friday', index: 5 },
    { day: 'Saturday', index: 6 },
  ])

  useEffect(() => {
    if (suggestions.length > 0) {
      addViews([...suggestions])
    }
  }, [suggestions])

  const editSuggestion = (index: number) => {
    setIsEditing(true)
    setIsEditingIndex(index)
    setDay({
      day: days[items[index].day].day,
      index: items[index].day,
    })
    SuggestionStore.setState({
      formData: {
        ...items[index],
        timeFrom: Number(items[index].timeFrom),
        timeTo: Number(items[index].timeTo),
      },
    })
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof formData, value)
  }

  const addSuggestion = () => {
    if (day.day === 'Select Day') {
      setMessage('Please select day', false)
      return
    }
    const inputsToValidate = [
      {
        name: 'title',
        value: formData.title,
        rules: { blank: true },
        field: 'System title',
      },

      {
        name: 'day',
        value: formData.day,
        rules: { blank: false },
        field: 'Day',
      },
      {
        name: 'timeFrom',
        value: new Date(formData.timeFrom).getTime(),
        rules: { blank: true },
        field: 'From',
      },
      {
        name: 'timeTo',
        value: new Date(formData.timeTo).getTime(),
        rules: { blank: true },
        field: 'To',
      },
      {
        name: 'content',
        value: formData.content,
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

    if (isEditing) {
      items[isEditingIndex] = formData
      setIsEditing(false)
      setIsEditingIndex(0)
    } else {
      addViews([
        ...items,
        {
          ...formData,
          timeFrom: new Date(formData.timeFrom).getTime(),
          timeTo: new Date(formData.timeTo).getTime(),
        },
      ])
    }
    resetForm()
    setDay({
      day: 'Select Day',
      index: 0,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    if (items.length === 0) {
      setMessage('Sorry, please add trading suggestion to continue', false)
      return
    }
    e.preventDefault()
    const data = new FormData()
    data.append('items', JSON.stringify(items))
    console.log(items)
    // const data = appendForm(inputsToValidate);
    updateItem(`${url}/?limit=${page_size}&sort=${sort}`, data, setMessage)
  }

  return (
    <>
      <div className="body-card layout_body">
        <div className="mb-3 page_title">Trading Suggestion</div>

        <div className="layout_wrap">
          <div className="layout_sib">
            {items.map((item, index) => (
              <div key={index} className="w-full stat_card mb-5">
                <div className="flex items-start mb-3">
                  <div className="min-w-[100px]">Title: </div>
                  <div className="title">{item.title} </div>
                </div>
                <div className="flex items-start mb-3">
                  <div className="min-w-[100px]">Percentage: </div>
                  <div className="title">{item.percent}% </div>
                </div>
                <div className="flex items-start mb-3">
                  <div className="min-w-[100px]">Day: </div>
                  <div className="title">
                    {days[item.day] && days[item.day].day}{' '}
                  </div>
                </div>
                <div className="flex items-start mb-3">
                  <div className="min-w-[100px]">Duration: </div>
                  <div className="title">
                    {formatTimeTo12Hour(Number(item.timeFrom))} -{' '}
                    {formatTimeTo12Hour(Number(item.timeTo))}{' '}
                  </div>
                </div>
                <div className="flex items-start mb-3">
                  <div className="form_input w-full">{item.content} </div>
                </div>
                <div className="w-full flex items-center text-custom text-xl">
                  <i className="bi bi-trash ml-auto cursor-pointer"></i>
                  <i
                    onClick={() => editSuggestion(index)}
                    className="bi bi-pencil-square ml-3 cursor-pointer"
                  ></i>
                </div>
              </div>
            ))}
            <div className="w-full stat_card mb-5">
              <div className="flex flex-col items-center justify-center">
                <div className="grid-2 grid-lay mb-5 w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Title
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Enter system title"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Percentage
                    </label>
                    <input
                      className="form_input"
                      name="percent"
                      value={formData.percent}
                      onChange={handleInputChange}
                      type="number"
                      placeholder="Enter percent"
                    />
                  </div>

                  <div className="flex flex-col relative">
                    <label className="label" htmlFor="">
                      Set Day
                    </label>
                    <div
                      onClick={() => setIsDay((e) => !e)}
                      className="form_input cursor-pointer"
                    >
                      {day.day}{' '}
                      <i
                        className={`bi bi-caret-down-fill ml-auto ${
                          isDay ? 'active' : ''
                        }`}
                      ></i>
                    </div>
                    {isDay && (
                      <div className="drop_list">
                        {days.map((item, index) => (
                          <div
                            onClick={() => {
                              setDay(item)
                              setForm('day', item.index)
                              setIsDay((e) => !e)
                            }}
                            key={index}
                            className="table_options_items"
                          >
                            {item.day}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      From
                    </label>
                    <div className="flex justify-between">
                      <div className="form_input sm w-input mr-6 flex-1">
                        {formData.timeFrom
                          ? `${formatTimeTo12Hour(formData.timeFrom)}`
                          : `Set Date & Time`}
                      </div>

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="timeFrom"
                          type="datetime-local"
                          onChange={handleInputChange}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      To
                    </label>
                    <div className="flex justify-between">
                      <div className="form_input sm w-input mr-6 flex-1">
                        {formData.timeTo
                          ? `${formatTimeTo12Hour(formData.timeTo)}`
                          : `Set Date & Time`}
                      </div>

                      <label className="time_btn" htmlFor="date">
                        <i className="time_icon bi bi-calendar-week"></i>
                        <input
                          id="date"
                          className="sm opacity-0 w-8"
                          name="timeTo"
                          type="datetime-local"
                          onChange={handleInputChange}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <textarea
                  className="form_input w-full mb-5"
                  id=""
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="flex justify-center">
                {loading ? (
                  <div className="custom_btn ">
                    <i className="bi bi-opencollective spin text-lg mr-3 animate-spin"></i>
                    Processing...
                  </div>
                ) : (
                  <>
                    <div className="custom_btn mx-2" onClick={addSuggestion}>
                      Add Suggestion
                    </div>
                    <div className="custom_btn mx-2" onClick={handleSubmit}>
                      Submit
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

export default Suggestion
