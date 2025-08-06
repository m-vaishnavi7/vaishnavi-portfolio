import React, { useState, useEffect } from 'react';
import client from '../api/client';
import * as DiIcons from 'react-icons/di';
import * as SiIcons from 'react-icons/si';
import * as FaIcons from 'react-icons/fa';
import * as BiIcons from 'react-icons/bi';

const AllIcons = {
  ...DiIcons,
  ...SiIcons,
  ...FaIcons,
  ...BiIcons,
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [showAll, setShowAll]   = useState(false); // new

  useEffect(() => {
    client.get('/api/projects')
      .then(({ data }) => setProjects(data))
      .catch(() => setError('Failed to load projects'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading projects…</p>;
  if (error)   return <p className="text-red-600">{error}</p>;

  // Decide how many to show
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="projects" className="py-16 bg-white md: pt-30 pb-30 saira-500">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-semibold text-indigo-800 text-center mb-8">
          Projects I’ve worked on
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((p) => (
            <div key={p._id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              {/* Image */}
              <div className="h-28 bg-gray-100 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-700 flex-1 mb-4">
                  {p.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <DiIcons.DiGithubAlt size={24} />
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-blue-600"
                      >
                        <BiIcons.BiLinkExternal size={24} />
                      </a>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {p.techStack?.map(({ iconKey }, idx) => {
                      const Icon = AllIcons[iconKey];
                      return Icon ? <Icon key={idx} size={20} /> : null;
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show more / Show less */}
        {projects.length > 6 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 border-2 border-indigo-600 text-indigo-600
                         rounded-full text-lg font-medium hover:bg-indigo-600 hover:text-white
                         transition-colors"
            >
              {showAll ? 'Show Less' : 'Show More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
