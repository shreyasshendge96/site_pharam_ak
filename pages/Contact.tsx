
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Real logic would involve an API call here
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Let's Build Your Medical Brand</h1>
            <p className="text-xl text-slate-600 mb-12">
              Ready to start an ethical and effective marketing journey? Reach out to us for a personalized consultation.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 text-teal-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <p className="text-slate-600">contact@nvogue.com</p>
                  <p className="text-slate-600">support@nvogue.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 text-sky-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <p className="text-slate-600">+1 (555) 123-4567</p>
                  <p className="text-slate-600">Mon - Fri, 9am - 6pm EST</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 text-emerald-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Visit Us</h4>
                  <p className="text-slate-600">123 Medical Plaza, Health District</p>
                  <p className="text-slate-600">Boston, MA 02108</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-teal-600 rounded-3xl text-white">
              <h4 className="text-xl font-bold mb-4">Urgent Campaign Request?</h4>
              <p className="opacity-90">If you need an immediate campaign for a health awareness event, please mark your email as 'URGENT' or call our hotline.</p>
            </div>
          </div>

          <div className="bg-white p-10 md:p-12 rounded-3xl shadow-xl border border-slate-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-100 text-teal-600 rounded-full mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-slate-600 mb-8">
                  Thank you for reaching out. A medical marketing consultant will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-teal-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="City General Hospital"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@hospital.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Service Needed</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all">
                    <option>Hospital Branding</option>
                    <option>Pharma Promotion</option>
                    <option>Health Awareness Campaign</option>
                    <option>Doctor Digital Marketing</option>
                    <option>Content & Copywriting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Tell us about your project</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe your goals and timeframe..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <span>Launch Campaign</span>
                  <Send size={18} />
                </button>
                <p className="text-xs text-slate-500 text-center mt-4">
                  By clicking, you agree to our privacy policy regarding medical data handling.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
