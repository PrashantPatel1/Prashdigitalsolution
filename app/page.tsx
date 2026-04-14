'use client';

import ContactForm from '../components/ContactForm';
import ServiceCard from '../components/ServiceCard';
import NavBar from '../components/NavBar';
import { useAuth } from '../lib/auth-context';

function HomeContent() {
  const { user } = useAuth();

  const services = [
    {
      title: 'Website Building',
      description: 'Create stunning, responsive websites with modern design and seamless user experience.',
      icon: '🌐'
    },
    {
      title: 'AI Automation',
      description: 'Automate workflows, personalize experiences, and build smart tools with AI-driven solutions.',
      icon: '🤖'
    },
    {
      title: 'SaaS Product Design',
      description: 'Launch scalable SaaS products with user-focused UX, secure infrastructure, and growth-ready features.',
      icon: '💻'
    },
    {
      title: 'Video Editing',
      description: 'Professional video editing services to bring your stories to life with cinematic quality.',
      icon: '🎬'
    },
    {
      title: 'Photography',
      description: 'Capture moments with artistic photography that tells your unique story and brand.',
      icon: '📸'
    }
  ];

  const values = [
    { title: 'Creative Excellence', description: 'We combine technical expertise with artistic vision to deliver outstanding results.' },
    { title: 'Modern Design', description: 'Clean, responsive digital experiences and professional visual storytelling.' },
    { title: 'Quality Focused', description: 'Every project is crafted with attention to detail and commitment to perfection.' }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <header className="flex flex-col gap-6 text-center lg:text-left">
          <div className="mx-auto inline-flex rounded-full bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-300/20 lg:mx-0">
            PRASH DIGITAL SOLUTIONS
          </div>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Professional websites, AI services, SaaS products, video editing, and photography.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              We build modern digital products, AI automation, and beautiful media that elevate your brand and help your business grow.
            </p>
          </div>
          <div className="mx-auto flex flex-col gap-4 sm:flex-row sm:justify-center lg:mx-0 lg:justify-start">
            {user ? (
              <a href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-amber-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
                Go to Dashboard
              </a>
            ) : (
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-amber-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
                Start a project
              </a>
            )}
            <a href="#services" className="inline-flex items-center justify-center rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white">
              Explore services
            </a>
          </div>
        </header>
      </section>

      <section id="services" className="border-t border-slate-800 py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-10 text-center lg:mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Our services</p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Solutions built for businesses ready to grow.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950/95 py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mb-10 text-center lg:mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">AI & SaaS products</p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Build modern products powered by AI and SaaS.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              From intelligent workflows to subscription platforms, we help companies deliver scalable digital products that delight customers.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-300/10 text-3xl">🧠</div>
              <h3 className="text-xl font-semibold text-white">AI Chatbots & Assistants</h3>
              <p className="mt-4 text-slate-300">Deliver smarter user experiences with conversational assistants, AI recommendations, and automated support.</p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-300/10 text-3xl">🚀</div>
              <h3 className="text-xl font-semibold text-white">SaaS MVPs</h3>
              <p className="mt-4 text-slate-300">Launch minimum viable products quickly with scalable architecture, secure sign-up flows, and analytics-ready dashboards.</p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-300/10 text-3xl">📊</div>
              <h3 className="text-xl font-semibold text-white">Analytics & Growth Tools</h3>
              <p className="mt-4 text-slate-300">Turn data into action with dashboards, conversion tracking, and automated insights for smarter product decisions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20">
                <h3 className="text-xl font-semibold text-white">{value.title}</h3>
                <p className="mt-4 text-slate-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">How we work</p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">A proven process to move your business forward.</h2>
            <div className="mt-8 space-y-6 text-slate-300">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <strong className="block text-lg font-semibold text-white">Consult</strong>
                <span className="mt-2 block">We discuss your vision, goals, and requirements to create a tailored plan for your project.</span>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <strong className="block text-lg font-semibold text-white">Create</strong>
                <span className="mt-2 block">We build websites, edit videos, and capture photographs with professional quality and attention to detail.</span>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                <strong className="block text-lg font-semibold text-white">Deliver</strong>
                <span className="mt-2 block">We provide polished final products and ongoing support to ensure your satisfaction and success.</span>
              </div>
            </div>
          </div>
          <div id="contact" className="rounded-4xl border border-slate-800 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/20">
            <h3 className="text-2xl font-bold text-white">Contact our team</h3>
            <p className="mt-4 text-slate-300">Ready to discuss website building, AI, SaaS products, video editing, or photography? Send us the details and we’ll respond quickly.</p>
            <div className="mt-8 space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 text-slate-300">
              <div className="space-y-2">
                <p>
                  <span className="font-semibold text-white">Mobile:</span>{' '}
                  <a href="tel:+918370025616" className="text-amber-300 hover:underline">+91 8370025616</a>
                </p>
                <p>
                  <span className="font-semibold text-white">Email:</span>{' '}
                  <a href="mailto:prashantkushwah5616@gmail.com" className="text-amber-300 hover:underline">prashantkushwah5616@gmail.com</a>
                </p>
                <p>
                  <span className="font-semibold text-white">Instagram:</span>{' '}
                  <a href="https://instagram.com/er_prashant_kushwah_" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-amber-300 hover:underline">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-300/15 text-amber-300">📷</span>
                    @Er_Prashant_Kushwah_
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-center text-slate-400 sm:px-10 lg:px-12 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <p>© {new Date().getFullYear()} PRASH DIGITAL SOLUTIONS. All rights reserved.</p>
            <p className="mt-2 text-slate-400">Mobile: <a href="tel:+918370025616" className="text-amber-300 hover:underline">+91 8370025616</a></p>
            <p className="text-slate-400">Email: <a href="mailto:prashantkushwah5616@gmail.com" className="text-amber-300 hover:underline">prashantkushwah5616@gmail.com</a></p>
          </div>
          <div className="text-slate-400">
            <p className="mb-2">Professional websites, AI services, SaaS products, video editing, and photography.</p>
            <a href="https://instagram.com/Er_prashant_kushwah_" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-amber-300 hover:underline">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-300/15 text-amber-300">📷</span>
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default function Home() {
  return (
    <>
      <NavBar />
      <HomeContent />
    </>
  );
}
