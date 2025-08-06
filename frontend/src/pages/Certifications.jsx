import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { FiExternalLink } from 'react-icons/fi';

export default function Certifications() {
  const [certifications, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.get('/api/certifications')
      .then(res => setCerts(res.data))
      .catch(() => setError('Failed to load certifications'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading certifications…</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <section id="certifications" className="py-16 bg-white min-h-screen saira-500 pt-30">
      <div className="container mx-auto px-6 lg:px-24">
        {/* Heading */}
        <h2 className="text-4xl font-semibold text-indigo-800 text-center mb-4">
          My Certifications
        </h2>
        <p className="text-gray-600 text-center mb-12">
          All the official certificates and badges I’ve earned.
        </p>

        {/* Grid of cert cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
            >

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-gray-900 mb-1">
                  {cert.title}
                </h3>
                <p className="text-gray-700 mb-2">{cert.issuer}</p>
                <p className="text-gray-500 text-sm mb-4">{cert.issueDate}</p>

                {/* View link */}
                {cert.credentialLink && (
                  <a
                    href={cert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    View Certificate&nbsp;
                    <FiExternalLink className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
