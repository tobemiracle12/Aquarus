'use client'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FaqStore from '@/src/zustand/team/Faq'
import { Faq } from '@/src/interface/team/interface'

function FaqPage() {
  const { faqResults } = FaqStore()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [newFaqs, setNewFaqs] = useState<Faq[]>([])
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    setNewFaqs(faqResults.filter((item) => item.category === activeCategory))
    setOpenIndex(null) // close when category changes
  }, [activeCategory, faqResults])

  useEffect(() => {
    if (faqResults.length > 0 && !activeCategory) {
      setActiveCategory(faqResults[0].category)
    }
  }, [faqResults, activeCategory])

  return (
    <div className="flex lg:py-[70px] justify-center bg-[var(--backgroundColor)] px-[15px]">
      <div className="customContainer">
        <div className="grid md:grid-cols-3 md:gap-7 gap-4 cursor-pointer w-full">
          {/* LEFT NAV */}
          <div className="flex flex-col md:col-span-1 shadow-lg py-[45px] px-[35px] w-full mb-7">
            <div className="text-[25px] text-[var(--primaryTextColor)] font-bold mb-5">
              Quick Navigation
            </div>

            {Array.from(new Set(faqResults.map((item) => item.category))).map(
              (category, index) => (
                <div
                  key={index}
                  onClick={() => setActiveCategory(category)}
                  className={`${
                    activeCategory === category
                      ? 'text-[var(--customRedColor)]'
                      : ''
                  } text-[var(--secondaryTextColor)] hover:text-[var(--customRedColor)] underline mb-3`}
                >
                  {category}
                </div>
              )
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col md:col-span-2 w-full">
            <div className="text-[var(--customColor)] lg:text-[27px] text-[23px] underline mb-5 font-bold">
              Customer Support
            </div>

            {newFaqs.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={index}
                  className="flex px-7 py-6 flex-col shadow-sm mb-6"
                >
                  {/* QUESTION */}
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <div className="text-[20px] text-[var(--primaryTextColor)]">
                      {item.question}
                    </div>

                    <motion.i
                      className="bi bi-plus-lg text-[28px] text-[var(--primaryTextColor)] ml-auto"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </div>

                  {/* ANSWER */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div
                          className="text-[var(--secondaryTextColor)] mt-4"
                          dangerouslySetInnerHTML={{
                            __html: item.answer,
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FaqPage
