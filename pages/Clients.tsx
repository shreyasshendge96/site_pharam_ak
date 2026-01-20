
import React from 'react';
import { Hospital, Microscope, Pill, Stethoscope, HandHelping } from 'lucide-react';

const clientCategories = [
  {
    name: "Hospitals",
    icon: <Hospital className="h-10 w-10" />,
    description: "From multi-specialty corporate hospitals to community-based health centers."
  },
  {
    name: "Pharma Companies",
    icon: <Pill className="h-10 w-10" />,
    description: "Global pharmaceutical brands and niche biotech startups."
  },
  {
    name: "Diagnostic Centers",
    icon: <Microscope className="h-10 w-10" />,
    description: "Pathology labs, imaging centers, and genomics startups."
  },
  {
    name: "Individual Practitioners",
    icon: <Stethoscope className="h-10 w-10" />,
    description: "Specialized doctors, dentists, and healthcare consultants."
  },
  {
    name: "Healthcare NGOs",
    icon: <HandHelping className="h-10 w-10" />,
    description: "Public health organizations and non-profits focused on awareness."
  }
];

const Clients: React.FC = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl font-bold mb-6">Partners in Health</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We work across the healthcare spectrum, bringing specialized marketing expertise to those who care for others.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {clientCategories.map((cat, idx) => (
            <div key={idx} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="text-teal-600 mb-6">{cat.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{cat.name}</h3>
              <p className="text-slate-600 leading-relaxed">{cat.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-teal-50 rounded-3xl text-center">
          <h2 className="text-2xl font-bold text-teal-900 mb-6">Join Our Growing Network</h2>
          <p className="text-teal-700 mb-10 max-w-xl mx-auto">
            Whether you're a startup clinic or a major hospital chain, we have the tools to elevate your medical brand.
          </p>
          <div className="relative flex overflow-hidden group">
            <div className="flex animate-marquee whitespace-nowrap gap-12 group-hover:[animation-play-state:paused]">
              {[
                "Merck.png", "cipla.png", "dr-reddy.png", "glenmark.png",
                "hetero.png", "ipca.png", "lupin.png", "madtronic.png",
                "san-farma.png", "terumo.png", "trhermofisher.png", "usv.png",
                "zeiss.png", "zydus.png"
              ].map((logo, idx) => (
                <div key={idx} className="flex-shrink-0 w-48 h-20 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <img
                    src={`/logo/${logo}`}
                    alt="Client Logo"
                    className="max-w-full max-h-full object-contain opacity-90 hover:opacity-100"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {[
                "Merck.png", "cipla.png", "dr-reddy.png", "glenmark.png",
                "hetero.png", "ipca.png", "lupin.png", "madtronic.png",
                "san-farma.png", "terumo.png", "trhermofisher.png", "usv.png",
                "zeiss.png", "zydus.png"
              ].map((logo, idx) => (
                <div key={`dup-${idx}`} className="flex-shrink-0 w-48 h-20 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <img
                    src={`/logo/${logo}`}
                    alt="Client Logo"
                    className="max-w-full max-h-full object-contain opacity-90 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;
