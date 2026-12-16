import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import about from '../assets/about.jpg';

const features = [
  { title: "Clean Code", desc: "Maintainable & Scalable" },
  { title: "High Performance", desc: "Optimized Loading" },
  { title: "Responsive Design", desc: "Mobile-First Approach" },
  { title: "Modern Stack", desc: "Latest Technologies" }
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[var(--color-brand-card)] min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading 
          label="Get To Know Me" 
          title="About Me" 
        />
        
        <div className="flex flex-col lg:flex-row gap-16 mt-16 items-center">
          {/* Left: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 w-full"
          >
            <img
              src={about}
              loading="lazy"
              decoding="async"
              alt="Developer workspace coding setup"
              className="w-full max-h-[540px] object-cover rounded-2xl shadow-lg"
            />
          </motion.div>
          
          {/* Right: Features */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="flex-1 w-full"
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-[var(--color-brand-heading)] mb-6 leading-snug">
                I&apos;m a WordPress &amp; Frontend Developer
              </h3>
              <div className="space-y-4 text-[var(--color-brand-text)] text-lg leading-relaxed">
                <p>
                 I build responsive business and WooCommerce websites with WordPress, Elementor Pro and ACF. I also work with React.js and Tailwind CSS, and I enjoy combining modern frontend techniques with WordPress to create fast, clean websites for businesses and clients.              
                </p>
                <p>
                  I recently completed a WordPress Developer internship at AbramSoft, where I worked on live client websites, including WooCommerce stores and business websites. Earlier, I interned as a Frontend Developer, building responsive pages with HTML, CSS, JavaScript, Bootstrap and React.js & TailwindCss.
                </p>
                <p>
                  Open to junior WordPress and Frontend roles in Lahore (on-site or hybrid).
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <div key={i} className="bg-[var(--color-brand-bg)] p-6 rounded-2xl border border-white/5 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-[var(--color-brand-primary)] mt-1 bg-[var(--color-brand-primary)]/10 rounded-full p-1">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[var(--color-brand-heading)] mb-1">{feature.title}</h4>
                    <p className="text-[var(--color-brand-text)] text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
