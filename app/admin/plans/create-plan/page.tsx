'use client'
import Aside from '@/components/Admin/Aside'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import PlanStore from '@/src/zustand/team/Plan'
import { MessageStore } from '@/src/zustand/msgStore'
import { validateInputs } from '@/lib/validation'
import { appendForm } from '@/lib/helpers'

const CreatePlan: React.FC = () => {
  const { plan, setForm, resetForm, loading, updateItem, postItem, getPlan } =
    PlanStore()
  const { setMessage } = MessageStore()
  const [isEditing, setIsEditing] = useState(false)
  const url = '/plans'
  const [id, setId] = useState<number | null>(null)
  let itemId: number | null = null

  useEffect(() => {
    const query = window.location.search
    itemId = Number(new URLSearchParams(query).get('id'))

    const initialize = async () => {
      if (itemId !== 0 && itemId !== null) {
        setId(Number(itemId))
        setIsEditing(true)
        getPlan(`${url}/?id=${itemId}`, setMessage)
      } else {
        setId(null)
        setIsEditing(false)
        resetForm()
      }
    }

    initialize()
  }, [itemId])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(name as keyof typeof plan, value)
  }

  const handleFileChange =
    (key: keyof typeof plan) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files ? e.target.files[0] : null
      setForm(key, file)
    }

  const handleSubmit = async (e: React.FormEvent) => {
    const inputsToValidate = [
      {
        name: 'planName',
        value: plan.planName,
        rules: { blank: true },
        field: 'Plan name ',
      },
      {
        name: 'planDuration',
        value: plan.planDuration,
        rules: { blank: true },
        field: 'Plan duration',
      },
      {
        name: 'planCycle',
        value: plan.planCycle,
        rules: { blank: false },
        field: 'Plan cylce',
      },

      {
        name: 'planBanner',
        value: plan.planBanner,
        rules: { blank: false },
        field: 'Minimum',
      },
      {
        name: 'planMinimum',
        value: plan.planMinimum,
        rules: { blank: true },
        field: 'Minimum',
      },
      {
        name: 'planMaximum',
        value: plan.planMaximum,
        rules: { blank: false },
        field: 'Maximum',
      },
      {
        name: 'planPercentage',
        value: plan.planPercentage,
        rules: { blank: true },
        field: 'Percentage ',
      },
      {
        name: 'referralCommission',
        value: plan.referralCommission,
        rules: { blank: true },
        field: 'Referral Commission',
      },
      {
        name: 'planTags',
        value: plan.planTags,
        rules: { blank: false },
        field: 'Plan Tags',
      },
      {
        name: 'volume',
        value: plan.volume,
        rules: { blank: false },
        field: 'Volume',
      },
      {
        name: 'time',
        value: new Date().getTime(),
        rules: { blank: true, minLength: 2 },
        field: 'Time',
      },

      {
        name: 'planDescription',
        value: plan.planDescription,
        rules: { blank: false },
        field: 'Description',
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
          {`${isEditing ? `Edit Plan` : 'Create Plan'}`}
        </div>
        <div className="layout_wrap">
          <div className="layout_sib">
            <div className="w-full stat_card mb-5">
              <div className="flex justify-center">
                <div className="grid-2 grid-lay w-full">
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Name
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="planName"
                      value={plan.planName}
                      onChange={handleInputChange}
                      placeholder="Enter plan name "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Duration
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="planDuration"
                      value={plan.planDuration}
                      onChange={handleInputChange}
                      placeholder="Enter plan duration in days"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Minimum
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="planMinimum"
                      value={plan.planMinimum}
                      onChange={handleInputChange}
                      placeholder="Enter plan minimum "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Maximum
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="planMaximum"
                      value={plan.planMaximum}
                      onChange={handleInputChange}
                      placeholder="Enter plan maximum"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Percentage
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="planPercentage"
                      value={plan.planPercentage}
                      onChange={handleInputChange}
                      placeholder="Enter plan percentage "
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Referral Commission
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="referralCommission"
                      value={plan.referralCommission}
                      onChange={handleInputChange}
                      placeholder="Enter referral commission"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Volume
                    </label>
                    <input
                      className="form_input"
                      type="number"
                      name="volume"
                      value={plan.volume}
                      onChange={handleInputChange}
                      placeholder="Enter volume"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="label" htmlFor="">
                      Plan Tags
                    </label>
                    <input
                      className="form_input"
                      type="text"
                      name="planTags"
                      value={plan.planTags}
                      onChange={handleInputChange}
                      placeholder="Enter plan tags"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col mb-3">
                <label className="label" htmlFor="">
                  Plan Description
                </label>
                <textarea
                  name="planDescription"
                  value={plan.planDescription}
                  onChange={handleInputChange}
                  placeholder="Enter plan description"
                  className="form_input"
                ></textarea>
              </div>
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
                <label htmlFor="planBanner" className="custom_btn mr-3">
                  <input
                    className="file_input"
                    type="file"
                    name="planBanner"
                    id="planBanner"
                    accept="image/*"
                    onChange={handleFileChange('planBanner')}
                  />
                  <i className="bi bi-cloud-arrow-up text-2xl mr-2"></i>
                  Plan Banner
                </label>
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
