'use client'

import React, { useState, useEffect } from 'react';
import me from '../assets/me.png'


import client from '../api/client';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';

const iconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Resume: FaDownload,
};

export default function SocialLinks() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    client.get('/api/socials')
      .then(res => {
        const data = res.data;

        // Convert the object into an array of { platform, url }
        const formatted = Object.entries(data)
          // filter out Mongo fields
          .filter(([key]) => ['github', 'linkedin', 'resume'].includes(key))
          .map(([platform, url]) => ({ platform, url }));

        setLinks(formatted);
      })
      .catch(console.error);
  }, []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (

    <div id="home" className="bg-white saira-500 mt-1 lg:w-screen">

      <div className="relative isolate pt-14 sm:px-4 md:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-0 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
          />
        </div>
        <div className="mx-auto max-w-screen-xl text-center sm:py-1 lg:py-32 h-auto lg:h-screen">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-12 py-32 sm:py-48 lg:py-10">

            <div className="text-center md:text-left md:col-span-2">
              <div className="text-center">
                <p1 className="text-lg font-medium text-pretty text-gray-500 sm:text-xl/8 lg:py-6">
                  Hi, my name is
                </p1>
                <h1 className="mt-8 sm:text-3xl lg:text-6xl font-bold bg-gradient-to-r from-indigo-700 via-blue-500 to-pink-700 bg-clip-text text-transparent ">
                  Vaishnavi   Madhavaram
                </h1>
                <p1 className="mt-14 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
                  A Passionate Software Engineer | ML Developer | AI Enthusiast | Full Stack Developer
                </p1>
                <div className="mt-24 flex items-center justify-center gap-x-6">

                  <a href="https://github.com/m-vaishnavi7" className="text-gray-400 hover:text-gray-500">
                    <span className="sr-only">GitHub</span>
                    <svg className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/in/vaishnavi-madhavaram/" className="ml-5 text-gray-700 hover:text-blue-600">
                    {/* size controlled by h-6 w-6, color by text-… */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-12 w-12"
                      fill="currentColor"
                      viewBox="0 0 448 512"
                    >
                      <path d="M100.28 448H7.4V148.9h92.88zm-46.44-338C24.24 110 0 85.6 0 56a56.28 56.28 0 01112.56 0c0 29.6-24.24 54-54.72 54zm394.36 338h-92.68V302.4c0-34.7-.7-79.3-48.27-79.3-48.28 0-55.67 37.7-55.67 76.7V448h-92.82V148.9h89.15v40.8h1.3c12.4-23.5 42.7-48.2 87.95-48.2 94 0 111.38 61.9 111.38 142.3V448z" />
                    </svg>
                  </a>

                  <a href="#" className="text-gray-400 hover:text-gray-500 ml-5">
                    <span className="sr-only">Download</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" stroke="white">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-1 flex justify-center md:justify-end">
              <div className=" w-1/2           /* 50% of parent on mobile */
      sm:w-1/3         /* 33% on sm+ */
      md:w-70         /* 25% on md+ */
      lg:w-100         /* 20% on lg+ */
      aspect-square    /* keep it 1:1 */
      rounded-2xl 
      bg-cover bg-center 
      outline outline-2 outline-indigo-700 outline-offset-10 "
                style={{
                  backgroundImage: `url(${me})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75 -translate-y-28"
          />
        </div>
      </div>
    </div>
  )
}
