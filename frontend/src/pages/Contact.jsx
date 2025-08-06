// src/pages/Contact.jsx
import React, { useState } from 'react'
import axios from 'axios';



export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    details: '',
  })
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleFormSubmit = async (formData) => {
    try {
      const response = await axios.post('/api/contact', {
        name: form.name,
        email: form.email,
        message: form.details   // send as `message`
      });
      setStatus('success');
      setForm({ name: '', email: '', details: '' });

    } catch (error) {
      setStatus('error');
    }
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <section id="contact" className="min-h-screen py-16 bg-white saira-500 pt-30">
      <div className="container mx-auto px-6 lg:px-24">
        <h2 className="text-4xl lg:text-5xl font-bold text-indigo-800 text-center">
          Want to get in touch?<br />
          <span className="block mt-2">I’m all ears.</span>
        </h2>
        {/* Inline status banner */}
        {status === 'success' && (
          <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">
            ✅ Your message was sent!
          </div>
        )}
        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg">
            ❌ Oops, something went wrong.
          </div>
        )}

        <form
          onSubmit={(e) => { e.preventDefault(); handleFormSubmit(form); }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={form.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-3
                         focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md p-3
                         focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Additional details (full width) */}
          <div className="md:col-span-2">
            <label htmlFor="details" className="block text-sm font-medium text-gray-700">
              Additional details
            </label>
            <textarea
              name="details"
              id="details"
              rows={6}
              value={form.details}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md p-3
                         focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Submit button */}
          <div className="md:col-span-2 flex justify-center">
            <button
              type="submit"
              className="px-8 py-3 border-2 border-indigo-600 text-indigo-600
                         rounded-full text-lg font-medium hover:bg-indigo-600 hover:text-white
                         transition-colors"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
