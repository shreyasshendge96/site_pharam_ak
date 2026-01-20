
import React from 'react';
import { Target, Eye, Award, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Built on Trust & Precision</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            nvogue is a dedicated medical advertising agency bridging the gap between clinical excellence and creative communication.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Legacy in Healthcare</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded with a vision to revolutionize how healthcare is communicated, nvogue brings together a unique blend of medical professionals and advertising veterans. We understand that medical advertising is not just about catchy taglines—it's about accuracy, responsibility, and patient well-being.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Over the past decade, we have partnered with over 100 hospitals, pharma companies, and individual practitioners to create meaningful connections with their audiences.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-teal-500 h-6 w-6" />
                  <span className="font-semibold text-slate-700">Medical Ethics First</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-teal-500 h-6 w-6" />
                  <span className="font-semibold text-slate-700">100+ Brands Served</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-teal-500 h-6 w-6" />
                  <span className="font-semibold text-slate-700">Domain Experts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-teal-500 h-6 w-6" />
                  <span className="font-semibold text-slate-700">Global Reach</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                alt="Healthcare team working"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 bg-teal-600 text-white p-10 rounded-2xl hidden md:block">
                <p className="text-4xl font-bold mb-1">12+</p>
                <p className="text-sm uppercase tracking-wider font-semibold">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10">
              <Target className="h-12 w-12 text-teal-400 mb-8" />
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                To provide medical institutions and healthcare brands with ethical, creative, and regulatory-compliant advertising solutions that empower patients and build lasting trust.
              </p>
            </div>
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10">
              <Eye className="h-12 w-12 text-sky-400 mb-8" />
              <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                To be the global benchmark for responsible medical advertising, where data-driven strategy meets empathetic communication to improve public health awareness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Expertise */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Expertise</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We are a multi-disciplinary team of creatives, copywriters, and medical consultants.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Creative Directors",
                desc: "Visual storytellers specialized in healthcare aesthetics and branding.",
                icon: <Award className="h-10 w-10 text-teal-500 mx-auto mb-4" />
              },
              {
                title: "Medical Writers",
                desc: "Content creators with clinical backgrounds ensuring medical accuracy.",
                icon: <CheckCircle2 className="h-10 w-10 text-sky-500 mx-auto mb-4" />
              },
              {
                title: "Compliance Officers",
                desc: "Experts in healthcare advertising regulations and ethical standards.",
                icon: <ShieldCheck className="h-10 w-10 text-emerald-500 mx-auto mb-4" />
              }
            ].map((skill, idx) => (
              <div key={idx} className="p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all">
                {skill.icon}
                <h4 className="text-xl font-bold mb-2">{skill.title}</h4>
                <p className="text-slate-600">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// Simple icon wrapper used in the loop above
const ShieldCheck = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default About;
