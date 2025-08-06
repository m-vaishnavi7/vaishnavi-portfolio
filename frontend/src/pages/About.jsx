import React, { useState, useEffect } from 'react';
import client from '../api/client';
import * as DiIcons from 'react-icons/di';
import * as SiIcons from 'react-icons/si';
import * as FaIcons from 'react-icons/fa';
import * as BiIcons from 'react-icons/bi';


// Merge all packs into one lookup object
const AllIcons = {
  ...DiIcons,
  ...SiIcons,
  ...FaIcons,
  ...BiIcons,
};


export default function Example() {
    const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client.get('/api/skill')
      .then(res => setSkills(res.data))
      .catch(err => {
        console.error('❌ /api/skills failed', err);
        setError('Could not load skills');
      })
      .finally(() => setLoading(false));
  }, []);

  const languages = skills.filter(s => s.category === "Languages");
    const frameworks = skills.filter(s => s.category === "Frameworks & Libraries");
    const tools = skills.filter(s => s.category === "Tools");

  return (
    <div id="about" className="bg-white w-full py-24 sm:py-32 md:pt-14 saira-500 overflow-x-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 lg:max-w-7xl lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:mt-10 lg:grid-cols-3 lg:grid-rows-3 auto-rows-min">
            {/* About Me */}
          <div className="relative lg:row-start-1 lg:row-span-3 ld:col-span-1">
            <div className="absolute inset-px rounded-lg bg-white max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <h2 className="mt-2 text-4xl font-medium tracking-tight text-indigo-800 max-lg:text-center">About Me</h2>
                <p className="mt-2 mb-10 text-sm/6 text-gray-600 max-lg:text-center">
                  Since beginning my journey as a freelance software engineer 3+ years ago, I’ve built end‑to‑end web applications for startups and enterprises alike.
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-black/5 max-lg:rounded-t-4xl" />
          </div>
          {/* Languages */}
          <div className="relative col-span-full lg:col-start-2 lg:col-span-2 lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-white" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
               <p className="inline-block text-center text-2xl font-bold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-lg mb-2"> Languages </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-0">
                {skills
                    .find(s => s.category === "Languages")
                    ?.skills.map(({ name, iconKey }) => {
                    const Icon = AllIcons[iconKey];
                    return (
                        <div
                        key={name}
                        className="
                            bg-white dark:bg-gray-800 
                            rounded-xl p-4 flex flex-col items-center 
                            border-0 shadow-none outline-none
                        "
                        >
                        {Icon
                          ? <Icon size={36} className="mb-2" />
                          : <span className="mb-2">{name[0]}</span> /* fallback */}
                        <span className="text-sm font-medium">{name}</span>
                        </div>
                    );
                    })}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-black/5" />
          </div>
          {/* Frameworks & Libraries */}
          <div className="relative col-span-full lg:col-start-2 lg:col-span-2 lg:row-start-2">
            <div className="absolute inset-px rounded-lg bg-white" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
               <p className="inline-block text-center text-2xl font-bold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-lg mb-2"> Frameworks & Libraries </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-0">
                {skills
                    .find(s => s.category === "Frameworks & Libraries")
                    ?.skills.map(({ name, iconKey }) => {
                    const Icon = AllIcons[iconKey];
                    return (
                        <div
                        key={name}
                        className="
                            bg-white dark:bg-gray-800 
                            rounded-xl p-4 flex flex-col items-center 
                            border-0 shadow-none outline-none
                        "
                        >
                        {Icon
                          ? <Icon size={36} className="mb-1" />
                          : <span className="mb-1">{name[0]}</span> /* fallback */}
                        <span className="text-sm font-medium">{name}</span>
                        </div>
                    );
                    })}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-black/5" />
          </div>
          {/* Tools */}
          <div className="relative col-span-full lg:col-start-2 lg:col-span-2 lg:row-start-3">
            <div className="absolute inset-px rounded-lg bg-white" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
               <p className="inline-block text-center text-2xl font-bold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-lg mb-2">Tools</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-0">
                {skills
                    .find(s => s.category === "Dev Tools")
                    ?.skills.map(({ name, iconKey }) => {
                    const Icon = AllIcons[iconKey];
                    return (
                        <div
                        key={name}
                        className="
                            bg-white dark:bg-gray-800 
                            rounded-xl p-4 flex flex-col items-center 
                            border-0 shadow-none outline-none
                        "
                        >
                        {Icon
                          ? <Icon size={36} className="mb-2" />
                          : <span className="mb-2">{name[0]}</span> /* fallback */}
                        <span className="text-sm font-medium">{name}</span>
                        </div>
                    );
                    })}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-black/5" />
          </div>
        </div>
      </div>
    </div>
  )
}
