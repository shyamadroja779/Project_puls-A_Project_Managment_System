import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-indigo-500/30">
      {/* --- HEADER --- */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="text-xl font-bold text-white">P</span>
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
              Project_Plus
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 bg-white/[0.03] backdrop-blur-md border border-white/5 px-8 py-2 rounded-full shadow-xl">
            <Link href="#home" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Home</Link>
            <Link href="#about" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">About Us</Link>
            <Link href="#contact" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Contact Us</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-6 py-2.5 bg-white text-neutral-950 text-sm font-bold rounded-full hover:bg-neutral-200 transition-all active:scale-95 shadow-lg shadow-white/5"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      <main className="relative pt-20">
        {/* --- HERO SECTION --- */}
        <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6">
          {/* Decorative Blobs */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-4xl w-full text-center relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-indigo-400">Welcome to Project_Plus 2.0</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tighter">
              Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 animate-gradient-x">Project Management</span> for Modern Students.
            </h1>

            <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Project_Plus empowers students and staff to collaborate seamlessly, track academic milestones, and deliver excellence through streamlined project workflows.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98]">
                Get Started
              </Link>
              <Link href="#about" className="w-full sm:w-auto px-8 py-4 bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] text-white font-bold rounded-2xl transition-all active:scale-[0.98]">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* --- ABOUT US SECTION --- */}
        <section id="about" className="py-24 px-6 bg-neutral-900/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent z-10" />
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                  alt="Team Collaboration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 border border-white/10 rounded-3xl z-20" />
              </div>

              <div>
                <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-500 mb-4">About Us</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Driving Innovation in Student Collaboration.
                </h3>
                <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                  Project_Plus - A NextGen Student Project Management System  was built to bridge the gap between complex academic requirements and efficient project execution. We believe that every student deserves a platform that simplifies coordination and enhances productivity.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { title: "Smart Tracking", desc: "Monitor every milestone with precision." },
                    { title: "Team Synergy", desc: "Collaborate in real-time with peers." },
                    { title: "Seamless Access", desc: "Access your dashboard anytime, anywhere." },
                    { title: "Secure Data", desc: "Enterprise-grade security for your files." }
                  ].map((item, idx) => (
                    <div key={idx} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-neutral-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CONTACT US SECTION --- */}
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg aspect-square bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-indigo-500 mb-4">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Have Questions?</h3>
            <p className="text-neutral-400 text-lg mb-12">
              Our team is here to support you. Reach out for any assistance or feedback.
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="bg-neutral-900 border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-6 font-bold">@</div>
                <h4 className="text-xl font-bold text-white mb-2">Email Us</h4>
                <p className="text-neutral-500 text-sm mb-4">For support or inquiries:</p>
                <a href="mailto:support@projectplus.com" className="text-indigo-400 font-medium hover:underline">support@projectplus.com</a>
              </div>

              <div className="bg-neutral-900 border border-white/5 p-8 rounded-3xl hover:border-white/10 transition-colors">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-6 font-bold">#</div>
                <h4 className="text-xl font-bold text-white mb-2">Visit Us</h4>
                <p className="text-neutral-500 text-sm mb-4">Main Academic Suite:</p>
                <p className="text-neutral-200 font-medium">123 University Drive, Floor 4</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="py-12 px-6 border-t border-white/5 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-white">P</span>
            </div>
            <span className="text-lg font-bold text-white">Project_Plus</span>
          </div>

          <div className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Project_Plus Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="#" className="text-neutral-500 hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="text-neutral-500 hover:text-white transition-colors">LinkedIn</Link>
            <Link href="#" className="text-neutral-500 hover:text-white transition-colors">Github</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}