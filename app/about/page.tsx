"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function About() {
  const specialists = [
    {
      name: "Dr. Sarah Jenkins",
      title: "Senior Cardiologist",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTRht2UKvg2xf3OTzhceXAgIHMwV6vQx77bvRs0NvnjG0fdRDAXcW_YCipgYw83olA357JAm6UtSK-nmWocEo93Z0oh9jZoi59Xpmb5oBwkJ8SeuT_notPRc_FIZJt9tcvbesMGDjGIvgG1J1lgZOSKOb2I5FmOkzQOzscLN_CaTHuT7Br6qd3P4zK_nXBh1QeutQ3PbAIUNlTSrZ7BsEcQFmixLGbg-57OFcugz1KNbJ00284JS-1MGauy3yS8CiJ3IVsurFvLGw"
    },
    {
      name: "Dr. Marcus Thorne",
      title: "Neurosurgeon",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoESayceLSTnN2lOsHHOil1BEKLtHQg_LSgTxARSPJsNsX_5Gg1jIbnfsCGBG22X-Qx1VkpK_oB1ql_6mWxbwAPVqH6-kj3vDkv63IIty50C1oY34ERFHbbmxGw8uFM_eG0zzkr2vlUkaVAbWNZwO-wRYr-QwMNi0TywcY-VrtqLPjcJWK0Gu0zTrrjtcBafq-2nk5FZa6EZHw5o5-i8zjYjOVaafKQ415IuJk2kf1Xwn9gHL-zSnzwi9QFV6MNwftCJircGFDKfE"
    },
    {
      name: "Dr. Elena Rodriguez",
      title: "Pediatric Specialist",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDilFni0dBLqkOe9yO-gjVZlrBpowHzyndclRJ0Wswvjg8pvdlFf8V3k19HQjlXcCqfRQud2stkg4GRJIF1kAteo4DuiwLY0-WF2KoYJFaIXNlb_G_xaRJZIr-ZSGZN5eHnvvTx00fNYPKqMak6z9Z2J9mwCLrnco6bHCS7HdnqBEonux1cVbCKbmt9MhSRJsKg4shVtPYG5GIQwzuZpVQB-YySEfUT7ii3NMaSvnyzb-bNCelYTMkL5DFa5-gJS0Kgzg3hRb3R7cQ"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Story Section */}
        <section className="px-6 max-w-7xl mx-auto mb-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary font-black text-[10px] uppercase tracking-widest mb-6">
                Our Genesis
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter mb-8 leading-[1.05]">
                Redefining the <span className="text-blue-600 italic">Clinical Sanctuary</span>
              </h1>
              <p className="text-on-surface-variant text-lg font-medium leading-relaxed mb-6">
                Clinical Serenity was founded on a singular premise: medical care should be as frictionless as it is precise. We transitioned from traditional clinical walls to a borderless digital ecosystem.
              </p>
              <p className="text-on-surface-variant text-lg font-medium leading-relaxed">
                By integrating state-of-the-art AI diagnostics with human-centric empathy, we provide a healthcare experience that respects your time, your privacy, and your unique physiological journey.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -bottom-10 -left-10 w-full h-full border-2 border-primary/10 rounded-[4rem]"></div>
              <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                <img 
                  alt="Modern Facility" 
                  className="w-full h-full object-cover"
                  src="/images/about-hero.png" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Milestones Section */}
        <section className="bg-surface-container-low py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: "Active Patients", val: "50k+" },
              { label: "Specialists", val: "200+" },
              { label: "Success Rate", val: "99.2%" },
              { label: "Consultations", val: "1M+" }
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <p className="text-4xl md:text-6xl font-black text-primary tracking-tighter mb-2 group-hover:scale-110 transition-transform">
                  {stat.val}
                </p>
                <p className="text-xs font-black uppercase tracking-widest text-on-surface-variant/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Medical Direction Showcase */}
        <section className="px-6 max-w-7xl mx-auto mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter mb-4">Clinical Leadership</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto font-medium">Guided by the world's most recognized medical directors and technology innovators.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {specialists.map((dr, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-[3rem] text-center border border-outline-variant/10 group active:scale-95 transition-all">
                <div className="w-48 h-48 mx-auto rounded-[2.5rem] overflow-hidden mb-8 shadow-xl group-hover:scale-105 transition-transform duration-700 ring-8 ring-primary/5">
                  <img alt={dr.name} className="w-full h-full object-cover" src={dr.image} />
                </div>
                <h3 className="text-xl font-black text-on-surface tracking-tight mb-2">{dr.name}</h3>
                <p className="text-primary font-black text-[10px] uppercase tracking-widest">{dr.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Global Vision Section */}
        <section className="mt-32 px-6 max-w-5xl mx-auto">
          <div className="p-12 md:p-20 bg-gradient-to-br from-primary to-primary-container rounded-[4rem] text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter relative z-10">Our Vision for 2030</h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto leading-relaxed relative z-10">
              By the end of the decade, we aim to provide every individual with a personalized digital twin for preventative health monitoring, making Clinical Serenity the global gold standard for autonomous healthcare.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
