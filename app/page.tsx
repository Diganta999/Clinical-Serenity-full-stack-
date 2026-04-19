"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-bold uppercase tracking-wider mb-6">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              Trusted by 50,000+ patients
            </div>
            <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight mb-6">
              Your Health, <span className="text-primary italic">Our Priority</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-lg mb-10 leading-relaxed">
              Experience medical care redefined through precision technology and empathetic clinical expertise. Manage your wellness journey from any device.
            </p>
              <button className="px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95 duration-200">
                Book Appointment
              </button>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="relative rounded-3xl overflow-hidden medical-glow aspect-[4/5] md:aspect-square lg:aspect-auto lg:h-[600px]">
              <img alt="Doctor profile" className="w-full h-full object-cover" data-alt="Professional doctor in white coat smiling in a modern medical office setting with soft natural light and blue clinical accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGWw3tkkYzM2snZs5IfQ1T0vQoXqVT7AstotPo4ydRWUDY-IaW9WZy_OJRepJWArX4MevadOzxoLJCb6NED6Xl1qpgh4eQB0Ocxdvl2p_rN0pSbdKDhuandNa2Yka2gQfi-zfWQ6DvmPEATxzkSuJEDoxGVEzS_EWvche5-wTekKhcKKwHU7o62a_jR93d2QNMRX3gqzQTJ2bI9Usbb9uV3v1RXMDA00yVXwWM3lkLsHOLtNV6FSx25zP5zdVbid9aDhqX76CBWYI"/>
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-header rounded-2xl medical-glow">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Live Vitality Monitoring</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
                    <span className="text-xs font-semibold text-secondary">Active Now</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-on-surface-variant">Heart Rate</p>
                    <p className="text-xl font-bold font-headline">72 <span className="text-xs font-normal">BPM</span></p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">Sleep Quality</p>
                    <p className="text-xl font-bold font-headline text-primary">94%</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">Hydration</p>
                    <p className="text-xl font-bold font-headline">Good</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold text-on-surface mb-4">Pioneering Digital Healthcare</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Seamlessly integrating clinical excellence with user-centric design for a frictionless patient experience.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-10 rounded-3xl medical-glow border-b-2 border-transparent hover:border-primary transition-all duration-300 group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">videocam</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Online Consultation</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Connect with world-class specialists from the comfort of your home via HD encrypted video calls.</p>
              <a className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all" href="#">Learn More <span className="material-symbols-outlined">arrow_forward</span></a>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-3xl medical-glow border-b-2 border-transparent hover:border-primary transition-all duration-300 group">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-secondary text-3xl">event_available</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Easy Booking</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Skip the waiting room. Schedule, reschedule, or cancel appointments with just a few taps.</p>
              <a className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all" href="#">Book Now <span className="material-symbols-outlined">arrow_forward</span></a>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-3xl medical-glow border-b-2 border-transparent hover:border-primary transition-all duration-300 group">
              <div className="w-16 h-16 bg-tertiary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-tertiary text-3xl">lock</span>
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">Secure Data</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">Your health data is protected with military-grade encryption and HIPAA compliance standards.</p>
              <a className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all" href="#">Security Protocol <span className="material-symbols-outlined">arrow_forward</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-headline text-4xl font-bold text-on-surface mb-4">Meet Our Top Specialists</h2>
              <p className="text-on-surface-variant max-w-xl">Consult with recognized leaders in specialized medicine, ranging from cardiology to pediatric wellness.</p>
            </div>
            <button className="px-6 py-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-primary hover:text-on-primary transition-all">View All Practitioners</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img alt="Dr. Sarah Jenkins" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Close-up portrait of female physician in white lab coat with stethoscope, soft background of medical office" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTRht2UKvg2xf3OTzhceXAgIHMwV6vQx77bvRs0NvnjG0fdRDAXcW_YCipgYw83olA357JAm6UtSK-nmWocEo93Z0oh9jZoi59Xpmb5oBwkJ8SeuT_notPRc_FIZJt9tcvbesMGDjGIvgG1J1lgZOSKOb2I5FmOkzQOzscLN_CaTHuT7Br6qd3P4zK_nXBh1QeutQ3PbAIUNlTSrZ7BsEcQFmixLGbg-57OFcugz1KNbJ00284JS-1MGauy3yS8CiJ3IVsurFvLGw"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold">4.9</span>
                </div>
              </div>
              <h4 className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Dr. Sarah Jenkins</h4>
              <p className="text-on-surface-variant text-sm font-medium mb-3">Senior Cardiologist</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-surface-container text-[10px] font-bold uppercase rounded">12y Exp.</span>
                <span className="px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase rounded">Top Rated</span>
              </div>
            </div>
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img alt="Dr. Marcus Thorne" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Professional male surgeon in blue scrubs looking confident, modern hospital hallway in soft focus background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoESayceLSTnN2lOsHHOil1BEKLtHQg_LSgTxARSPJsNsX_5Gg1jIbnfsCGBG22X-Qx1VkpK_oB1ql_6mWxbwAPVqH6-kj3vDkv63IIty50C1oY34ERFHbbmxGw8uFM_eG0zzkr2vlUkaVAbWNZwO-wRYr-QwMNi0TywcY-VrtqLPjcJWK0Gu0zTrrjtcBafq-2nk5FZa6EZHw5o5-i8zjYjOVaafKQ415IuJk2kf1Xwn9gHL-zSnzwi9QFV6MNwftCJircGFDKfE"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold">4.8</span>
                </div>
              </div>
              <h4 className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Dr. Marcus Thorne</h4>
              <p className="text-on-surface-variant text-sm font-medium mb-3">Neurosurgeon</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-surface-container text-[10px] font-bold uppercase rounded">15y Exp.</span>
                <span className="px-2 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold uppercase rounded">Expert</span>
              </div>
            </div>
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img alt="Dr. Elena Rodriguez" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Friendly female pediatrician smiling warmly, wearing a white coat, brightly lit clinical room background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDilFni0dBLqkOe9yO-gjVZlrBpowHzyndclRJ0Wswvjg8pvdlFf8V3k19HQjlXcCqfRQud2stkg4GRJIF1kAteo4DuiwLY0-WF2KoYJFaIXNlb_G_xaRJZIr-ZSGZN5eHnvvTx00fNYPKqMak6z9Z2J9mwCLrnco6bHCS7HdnqBEonux1cVbCKbmt9MhSRJsKg4shVtPYG5GIQwzuZpVQB-YySEfUT7ii3NMaSvnyzb-bNCelYTMkL5DFa5-gJS0Kgzg3hRb3R7cQ"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold">5.0</span>
                </div>
              </div>
              <h4 className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Dr. Elena Rodriguez</h4>
              <p className="text-on-surface-variant text-sm font-medium mb-3">Pediatric Specialist</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-surface-container text-[10px] font-bold uppercase rounded">8y Exp.</span>
                <span className="px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase rounded">Patient Choice</span>
              </div>
            </div>
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <img alt="Dr. James Wilson" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Senior male doctor in spectacles smiling, looking helpful, classic doctor office environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRHyiQu03XO8V65r344qk9y6qkFEoVD3hDzHZFMQviIVg1UVsHQfe_oTN8k-06OTZXBB5Rk9-1b6jv5PYm7tgahLlO-JG8jDGZs6tArzum-UCalV_oruyrkK4JOoPnjleLLxFTUBzsHuB4_JeG32lnGz1weVEPmaTsCJJQQzIhx8Ug0cryr5VdFUkKtjcHUf3EjgUax1xKb4M9WMxm5wfT5byiz7dM7pJd1pHJM3kIk6w2VZCpO9JKgv_0RjnGKwBRwtNeUHzeeBU"/>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-xs font-bold">4.7</span>
                </div>
              </div>
              <h4 className="font-headline text-lg font-bold group-hover:text-primary transition-colors">Dr. James Wilson</h4>
              <p className="text-on-surface-variant text-sm font-medium mb-3">Orthopedic Surgeon</p>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-surface-container text-[10px] font-bold uppercase rounded">20y Exp.</span>
                <span className="px-2 py-1 bg-outline-variant text-on-surface text-[10px] font-bold uppercase rounded">HOD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-on-surface text-on-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-headline text-4xl font-bold mb-6">Patient Stories of <br/><span className="text-secondary-fixed">Healing &amp; Hope</span></h2>
            <div className="space-y-12">
              <div className="relative pl-12">
                <span className="material-symbols-outlined absolute left-0 top-0 text-secondary-fixed text-4xl opacity-50">format_quote</span>
                <p className="text-xl italic font-light leading-relaxed mb-6">&quot;The tele-consultation experience was so smooth. I got my prescription within minutes and could talk to my specialist without traveling for hours."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-variant">
                    <img alt="Patient review" className="w-full h-full object-cover" data-alt="Portrait of a young professional woman smiling confidently" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6kLLFcZBXySn4-AF3qs2sBGSzhp7fGAcb_PWCSInN3bmRWTLAz1HpgxToMwS8jydhbFdnC0Bc1WVLgf8XaciX8g6dr7p01zS8VXbsptJQUre4Kby7T1k6v9znfBxMTb12rV21VRhyYnUh1U7v3ePgeeLSQa1soAG5SL38whY4d5MD09UEak-N0LhxeR2pPEWld2zVjC9bnSVEnhLItApdCHe8xPR0_qtyZpFot1TkiEcCO5isdLA16hsC45FkhMgZ2w9WsCXg9w8"/>
                  </div>
                  <div>
                    <p className="font-bold">Emma Richardson</p>
                    <p className="text-sm opacity-60">Verified Patient • London, UK</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-primary/20 rounded-3xl"></div>
            <img alt="Medical background" className="rounded-3xl relative z-10 w-full object-cover grayscale brightness-75" data-alt="Close-up of a doctor holding a digital tablet showing medical data, modern clinical environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQq8oPwu6us8NG0Mkp43QFcSU8tqnLI87L5I-0R_j5KmkPLIRhW3tB99wXrtXZ1lM1A4hEH7QNrjyyATRwWZ9BGggsPcQHnkgHrM3gPhZ3G8hLx5KMcfPSKHmBOVMpRwMKfcAH9g19vQFPJbg51PyTFzuLATk7QZunEayNUwOp2PG0NkwFvvW3ir9vUaQPZCUfre5umxpo4Wv1Q_XN3HH8lXzz1yj1jbOo64e5TPJJfmmkwjsOFNvrJIJc1FIMEhNJ87cTKU_1yYk"/>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary-container p-12 md:p-20 rounded-[3rem] text-center text-on-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="font-headline text-3xl md:text-5xl font-bold mb-8">Ready to Prioritize Your Wellness?</h2>
              <p className="text-on-primary-container text-lg mb-10 opacity-90 max-w-xl mx-auto">Join thousands of patients who have already transformed their healthcare experience with Clinical Serenity.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-10 py-4 bg-white text-primary font-bold rounded-xl hover:bg-surface-container-low transition-all active:scale-95">Download Mobile App</button>
                <button className="px-10 py-4 border border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all active:scale-95">Register as Doctor</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}