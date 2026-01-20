
import React, { useState } from 'react';

const projects = [
  {
    title: "City Heart Hospital Branding",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    description: "Complete identity overhaul including logo, interiors, and patient stationery."
  },
  {
    title: "NeuroCare Pharma Launch",
    category: "Product Launch",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=800",
    description: "Global advertising campaign for a new neurological supplement."
  },
  {
    title: "Diabetes Awareness Month",
    category: "Awareness",
    image: "https://images.unsplash.com/photo-1505751172107-573957a243b0?auto=format&fit=crop&q=80&w=800",
    description: "Digital and print campaign reaching 500k+ individuals."
  },
  {
    title: "Advanced Diagnostics Visuals",
    category: "Visual Identity",
    image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800",
    description: "High-end photography and photo-editing for a multi-specialty lab."
  },
  {
    title: "Wellness Clinic Social Growth",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&q=80&w=800",
    description: "Built a community of 50k followers focused on preventive healthcare."
  },
  {
    title: "Pediatric Wing Promotion",
    category: "Video Ads",
    image: "https://images.unsplash.com/photo-1536704689224-21f849615911?auto=format&fit=crop&q=80&w=800",
    description: "Animated video series for a child-friendly hospital environment."
  }
];

const Work: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Branding', 'Product Launch', 'Awareness', 'Visual Identity', 'Social Media', 'Video Ads'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="bg-white min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6">Our Recent Work</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore how we've helped healthcare providers tell their stories and connect with patients through award-winning campaigns.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === cat 
                  ? 'bg-teal-600 text-white shadow-md' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group overflow-hidden rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-teal-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3 group-hover:text-teal-600 transition-colors">{project.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
