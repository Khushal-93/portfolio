import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, 
  Cpu, 
  Layers, 
  Check, 
  Wrench, 
  ArrowUpRight,
  Binary
} from 'lucide-react';

// TODO: Move services configuration to portfolio.json in future release
interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  icon: React.ComponentType<{ className?: string }>;
  deliverables: string[];
  technologies: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'service-web3',
    number: '01',
    title: 'Web3 & Smart Contract Engineering',
    shortDescription:
      'Developing secure decentralized applications, trustless escrow smart contracts in Rust (Soroban / Stellar), and seamless Freighter wallet onboarding.',
    icon: Binary,
    deliverables: [
      'Soroban Smart Contract Development in Rust',
      'Trustless Escrow & Automated Multi-Sig Releases',
      'Native Freighter Wallet Web3 Authentication',
      'Simplified UI/UX for Non-Crypto Users',
    ],
    technologies: ['Rust', 'Soroban SDK', 'Stellar', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'service-ai',
    number: '02',
    title: 'AI Media Verification & Computer Vision',
    shortDescription:
      'Constructing deep learning vision pipelines, FastAPI inference backends, and interactive dashboards to classify synthetic deepfakes in under 2 seconds.',
    icon: Cpu,
    deliverables: [
      'Vision Transformers (ViT) & CNN Model Integration',
      'Sub-2s Real-Time Inference Speed',
      'Confidence Score Calculation & Visual Breakdown',
      'RESTful FastAPI & Flask Microservices',
    ],
    technologies: ['Python', 'FastAPI', 'PyTorch', 'OpenCV', 'React', 'Firebase Auth'],
  },
  {
    id: 'service-frontend',
    number: '03',
    title: 'Full-Stack & Offline-First Web Apps',
    shortDescription:
      'Architecting responsive, high-performance web applications and PWAs with Next.js, React, and Python, optimized for fast loading and offline field operation.',
    icon: Layers,
    deliverables: [
      'Offline-First Progressive Web Apps (PWAs)',
      'High-Speed Next.js & React Frontends',
      'Clean State Management & Responsive Layouts',
      'Business Workflow Automation & API Integration',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Vercel'],
  },
  {
    id: 'service-embedded',
    number: '04',
    title: 'Embedded Systems & Robotics Prototyping',
    shortDescription:
      'Designing and assembling autonomous Arduino-based embedded hardware, ultrasonic/IR sensor integration, and real-time collision-avoidance logic.',
    icon: Server,
    deliverables: [
      'Arduino UNO Hardware Circuit Integration',
      'Ultrasonic & IR Sensor Interfacing',
      'Motor Driver (L298N/L293D) Calibration',
      'Real-Time Autonomous Navigation Logic',
    ],
    technologies: ['Arduino UNO', 'C++ / Embedded C', 'HC-SR04', 'Servo', 'Motor Drivers'],
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-neutral-900 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#C3E41D]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full lime-tag text-xs font-mono uppercase tracking-widest mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>04 // CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
            SERVICES & <span className="text-[#C3E41D]">EXPERTISE</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl">
            Specialized development capabilities across Web3, AI pipelines, modern web applications, and embedded systems.
          </p>
        </div>

        {/* Services Numbered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="dark-card-interactive p-6 sm:p-8 rounded-2xl flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Number + Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-2xl font-extrabold text-[#C3E41D] group-hover:scale-105 transition-transform">
                        {service.number}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#141414] border border-neutral-800 flex items-center justify-center text-[#C3E41D]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="text-xs font-mono text-neutral-500 group-hover:text-[#C3E41D] flex items-center gap-1 transition-colors"
                      aria-label={`Inquire about ${service.title}`}
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-[#C3E41D] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-6 safe-text-wrap">
                    {service.shortDescription}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-2 mb-6">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#C3E41D]">
                      Deliverables:
                    </div>
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <Check className="w-3.5 h-3.5 text-[#C3E41D] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Chips */}
                <div className="pt-4 border-t border-neutral-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-[#0A0A0A] border border-neutral-800 text-[11px] font-mono text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
