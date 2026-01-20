
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Stethoscope, ShieldCheck, HeartPulse, Sparkles, Building2, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2070"
            alt="Medical background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Strategic Medical Advertising That <span className="text-teal-400">Builds Trust</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed">
              We combine deep healthcare domain expertise with creative excellence to help medical institutions, doctors, and pharma brands connect with patients ethically and effectively.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center transition-all shadow-xl"
              >
                Start Your Campaign
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center transition-all"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-4">The Medical Advantage</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Why Specialized Medical Advertising Matters</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Medical marketing isn't just about sales; it's about patient care, compliance, and credibility. At nvogue, we navigate the complex landscape of healthcare regulations to deliver campaigns that resonate and respect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldCheck className="h-10 w-10 text-teal-500" />,
                title: "Regulatory Compliance",
                desc: "Every creative asset is vetted against FDA, HIPAA, and local medical advertising standards to ensure 100% compliance."
              },
              {
                icon: <Users className="h-10 w-10 text-sky-500" />,
                title: "Patient-Centric Design",
                desc: "We focus on human stories and clear information that builds empathy and trust with patients and their families."
              },
              {
                icon: <Sparkles className="h-10 w-10 text-emerald-500" />,
                title: "Creative Excellence",
                desc: "Award-winning visuals and narratives that make your healthcare brand stand out in a crowded market."
              }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-all">
                <div className="mb-6">{item.icon}</div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Specialized Healthcare Services</h2>
              <p className="text-slate-600">From digital presence to physical branding, we cover the entire spectrum of medical communication.</p>
            </div>
            <Link to="/services" className="text-teal-600 font-semibold flex items-center hover:underline">
              View All Services <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Hospital Branding", icon: <Building2 className="text-sky-500" /> },
              { title: "Pharma Promotions", icon: <Stethoscope className="text-teal-500" /> },
              { title: "Health Camps", icon: <HeartPulse className="text-emerald-500" /> },
              { title: "Digital Marketing", icon: <Users className="text-indigo-500" /> },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-100 flex flex-col items-center text-center">
                <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-2xl">
                  {service.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900">{service.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-8">Ready to transform your healthcare presence?</h2>
          <p className="text-xl text-teal-50 mb-12 max-w-2xl mx-auto">
            Let's discuss how we can build a trustworthy and effective brand for your medical institution or pharma product.
          </p>
          <Link
            to="/contact"
            className="bg-white text-teal-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all inline-block shadow-xl"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
