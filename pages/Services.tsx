
import React from 'react';
import { 
  Megaphone, Building, Image as ImageIcon, Globe, 
  Pill, HeartPulse, Printer, Video, FileText, Share2 
} from 'lucide-react';

const servicesList = [
  {
    icon: <Megaphone className="h-8 w-8" />,
    title: "Medical Advertising Campaigns",
    description: "Multi-channel advertising strategies designed to reach the right patient at the right time.",
    useCases: ["New hospital wing launch", "Specialized surgery awareness", "Diagnostic package promos"],
    benefits: ["Targeted patient outreach", "High ROI", "Ethical persuasion"]
  },
  {
    icon: <Building className="h-8 w-8" />,
    title: "Hospital & Clinic Branding",
    description: "Developing a unique identity that reflects your institution's values and care standards.",
    useCases: ["Logo & identity design", "Wayfinding & signage", "Reception atmosphere"],
    benefits: ["Instant recognition", "Professional image", "Patient comfort"]
  },
  {
    icon: <ImageIcon className="h-8 w-8" />,
    title: "Visual Branding & Photo Editing",
    description: "Creative editing and professional healthcare imagery that looks clinical yet welcoming.",
    useCases: ["Before/After results (ethical)", "Poster design", "Facility photography"],
    benefits: ["High visual impact", "Realistic portrayals", "Brand consistency"]
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: "Digital Marketing for Doctors",
    description: "Personal brand management for medical professionals to build authority online.",
    useCases: ["LinkedIn thought leadership", "Personal websites", "SEO for clinics"],
    benefits: ["Authoritative presence", "Patient trust", "Controlled reputation"]
  },
  {
    icon: <Pill className="h-8 w-8" />,
    title: "Pharma Product Promotions",
    description: "Communicating the benefits and clinical data of medical products to HCPs and patients.",
    useCases: ["Drug launch brochures", "Doctor engagement materials", "Patient education leaflets"],
    benefits: ["Clinical clarity", "Compliance assurance", "Effective communication"]
  },
  {
    icon: <HeartPulse className="h-8 w-8" />,
    title: "Health Awareness Campaigns",
    description: "Public health initiatives and CSR campaigns focused on disease prevention and education.",
    useCases: ["Health camps", "Vaccination drives", "Chronic disease education"],
    benefits: ["Public goodwill", "Social impact", "Brand loyalty"]
  },
  {
    icon: <Printer className="h-8 w-8" />,
    title: "Print & Outdoor Media",
    description: "Tangible marketing assets from high-end brochures to large-format hospital banners.",
    useCases: ["Annual reports", "Exhibition stalls", "Outdoor billboards"],
    benefits: ["Physical presence", "High recall", "Traditional trust"]
  },
  {
    icon: <Video className="h-8 w-8" />,
    title: "Healthcare Video & Motion Design",
    description: "Engaging video content for medical training, patient explanation, and brand stories.",
    useCases: ["Patient testimonials", "Surgical procedure animation", "Virtual tours"],
    benefits: ["Complex info simplified", "Emotional connection", "Modern appeal"]
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: "Regulatory Content Creation",
    description: "Copywriting that balances marketing punch with medical accuracy and compliance.",
    useCases: ["Medical blogs", "White papers", "Newsletter curation"],
    benefits: ["Scientific accuracy", "SEO friendly", "Zero legal risk"]
  },
  {
    icon: <Share2 className="h-8 w-8" />,
    title: "Healthcare Social Media",
    description: "Community management and content creation for clinics and pharma social profiles.",
    useCases: ["Health tip reels", "Facebook community group", "Twitter news updates"],
    benefits: ["Daily engagement", "Patient community", "Rapid feedback"]
  }
];

const Services: React.FC = () => {
  return (
    <div className="bg-slate-50">
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Our Comprehensive Medical Solutions</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We provide a 360-degree approach to healthcare marketing, ensuring every touchpoint builds patient confidence.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {servicesList.map((service, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                </div>
                <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm uppercase tracking-wider font-bold text-slate-400 mb-4">Use Cases</h4>
                    <ul className="space-y-2">
                      {service.useCases.map((uc, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal-500 mt-1.5 mr-2 shrink-0"></span>
                          {uc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-wider font-bold text-slate-400 mb-4">Benefits</h4>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start text-sm text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-500 mt-1.5 mr-2 shrink-0"></span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-sky-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Need a Custom Strategy?</h2>
          <p className="text-xl text-sky-100 mb-12 max-w-2xl mx-auto">
            Every medical entity is unique. We offer tailored consultations to match your specific specialties and patient demographics.
          </p>
          <a href="#/contact" className="bg-teal-500 hover:bg-teal-400 text-white px-10 py-4 rounded-full font-bold text-lg transition-all inline-block">
            Let's Talk Results
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
