
import React from 'react';
import { ShieldAlert, Scale, ThumbsUp, HeartHandshake } from 'lucide-react';

const Ethics: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Why Medical Advertising is Different</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Advertising in healthcare is a sacred responsibility. We prioritize ethics and accuracy over aggressive marketing tactics.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="shrink-0 p-4 bg-red-50 rounded-2xl">
                  <Scale className="h-8 w-8 text-red-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Regulatory Standards</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Unlike standard retail, medical claims are subject to intense scrutiny. We ensure that every claim is backed by clinical data and follows FDA/HIPAA guidelines. We strictly avoid false promises or misleading information.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="shrink-0 p-4 bg-teal-50 rounded-2xl">
                  <ShieldAlert className="h-8 w-8 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Patient Trust & Sensitivity</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Healthcare branding touches lives at their most vulnerable. Our communication is designed to be empathetic, inclusive, and informative, never exploitative of a patient's condition.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="shrink-0 p-4 bg-sky-50 rounded-2xl">
                  <HeartHandshake className="h-8 w-8 text-sky-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Responsible Communication</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We believe in clarity. Our designs aim to simplify complex medical jargon so patients can make informed decisions about their health without confusion.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-8">Our Ethical Commitments</h2>
              <ul className="space-y-6">
                {[
                  "No 'Cure-All' or miraculous claims.",
                  "Full transparency in pharmaceutical pricing communication.",
                  "Respect for patient privacy in all visual storytelling.",
                  "Inclusion of necessary medical disclaimers.",
                  "Fact-checking by clinical domain experts.",
                  "Adherence to local and international medical advertising codes."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                    <ThumbsUp className="h-5 w-5 text-teal-500 shrink-0" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 p-6 bg-amber-50 rounded-2xl border border-amber-100 italic text-amber-800 text-sm">
                "Healthcare advertising is not just a business for us; it is a contribution to public health awareness."
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ethics;
