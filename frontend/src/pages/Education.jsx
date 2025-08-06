// src/pages/Education.jsx
import React, { useState, useEffect } from 'react';
import client from '../api/client';

export default function Education() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.get('/api/education')
      .then(res => setList(res.data))
      .catch(() => setError('Failed to load education'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading education…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <section id="education" className="relative bg-white py-16 min-h-screen saira-500 pt-36">
      <div className="container mx-auto px-6 lg:px-24">
        <h2 className="text-4xl font-semibold text-indigo-800 text-center mb-12">
          Education
        </h2>

        {/* vertical line 
        <div className="absolute left-1/10 lg:left-1/6 xl:left-1/4 top-50 h-180 md:h-130 w-px bg-gray-300 transform -translate-x-1/2" />
*/}
        <div className="space-y-16">
          {list.map((entry) => (
            <div key={entry._id} className="relative flex flex-col md:flex-row items-center">
              {/* circle */}
              <div className="absolute left-1/100 transform -translate-x-1/7 lg:-translate-x-1/2 xl:left-1/50 bg-indigo-700 rounded-full w-6 h-6 z-10" />

              {/* left card */}
              <div className="w-full ml-20 md:pr-8">
                <div className="bg-white rounded-lg shadow-lg p-6 mb-6 md:mb-0">
                  <div className="text-indigo-600 font-semibold">{entry.duration}</div>
                  <h2 className="mt-2 text-xl font-bold text-gray-800">
                    {entry.institution}
                  </h2>
                  <div className="text-gray-600">{entry.degree}</div>
                  <div className="text-gray-500 text-sm mt-1">{entry.location}</div>
                  <p className="mt-4 text-gray-700">{entry.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
