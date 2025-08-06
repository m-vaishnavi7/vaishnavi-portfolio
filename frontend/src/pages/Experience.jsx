import React, { useState, useEffect } from 'react'
import client from '../api/client'
import { Disclosure, Transition } from '@headlessui/react'
import { FaChevronDown } from 'react-icons/fa'

export default function Experience() {
  const [items, setItems]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    client.get('/api/experience')
      .then(({ data }) => {
        // normalize
        const raw = data
        const arr = Array.isArray(raw)
          ? raw
          : Array.isArray(raw.experience)
            ? raw.experience
            : Array.isArray(raw.experiences)
              ? raw.experiences
              : []
        setItems(arr.reverse())   // reverse once here
      })
      .catch(() => setError('Failed to load experience'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading experience…</p>
  if (error)   return <p className="text-red-600">{error}</p>

  return (
    <section id="experience" className="py-16 bg-white saira-500 min-h-[50vh] md:min-h-screen pt-36">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-3xl font-semibold text-indigo-800 text-center mb-12">
          Professional Experience
        </h2>

        <div className="space-y-4">
          {items.map(exp => (
            <Disclosure key={exp._id || exp.id} as="div" className="border rounded-lg">
              {({ open }) => (
                <>
                  <Disclosure.Button
                    className={`
                      w-full flex justify-between items-center 
                      px-6 py-4 text-left text-lg font-semibold
                      ${open ? 'bg-indigo-100 text-indigo-800' : 'bg-white text-gray-800'}
                      hover:bg-indigo-50 transition
                    `}
                  >
                    <span>
                      {exp.role || exp.position} @ {exp.company}
                    </span>
                    <FaChevronDown
                      className={`h-5 w-5 transform transition-transform duration-200
                        ${open ? 'rotate-180' : 'rotate-0'}`}
                    />
                  </Disclosure.Button>

                  <Transition
                    enter="transition duration-300 ease-out"
                    enterFrom="transform scale-y-90 opacity-0"
                    enterTo="transform scale-y-100 opacity-100"
                    leave="transition duration-200 ease-in"
                    leaveFrom="transform scale-y-100 opacity-100"
                    leaveTo="transform scale-y-90 opacity-0"
                  >
                    <Disclosure.Panel className="px-6 pb-6 bg-gray-50 text-gray-700">
                      <p className="text-sm text-gray-500 mb-2">{exp.dates || exp.duration}</p>
                      <div className="flex items-center space-x-2 text-gray-600 mb-4">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 19l-4.95-5.05a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{exp.location}</span>
                      </div>
                      <ul className="list-disc list-inside space-y-2 mb-4">
                        {exp.description.map((desc, idx) => (
                          <li key={idx} className="text-gray-700">
                            {desc}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map(tag => (
                          <span
                            key={tag}
                            className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Disclosure.Panel>
                  </Transition>
                </>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  )
}
