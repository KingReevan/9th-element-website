"use client";
import { useState } from "react";
import WhatsAppButton from "./components/WhatsAppButton";

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-slate-700"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-white p-6 md:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-yellow-500"> 
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-slate-900">
                  <path d="M3 11.5L12 3l9 8.5V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="text-lg font-semibold">8th Element</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-600">Close</button>
          </div>

          <nav className="mt-8 flex flex-col gap-4 text-lg">
            <a onClick={() => setOpen(false)} href="/services" className="block">Services</a>
            <a onClick={() => setOpen(false)} href="/projects" className="block">Projects</a>
            <a onClick={() => setOpen(false)} href="/locations" className="block">Locations</a>
            <a onClick={() => setOpen(false)} href="/about" className="block">About</a>
            <a onClick={() => setOpen(false)} href="/careers" className="block">Careers</a>
            <a onClick={() => setOpen(false)} href="/blog" className="block">Blog</a>
            <a onClick={() => setOpen(false)} href="/contact" className="block text-yellow-600 font-medium">Contact</a>
          </nav>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <WhatsAppButton />
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-yellow-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-slate-900">
                <path d="M3 11.5L12 3l9 8.5V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 21V12h8v9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="text-lg font-semibold">8th Element</span>
          </a>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="/services" className="hover:text-slate-900">Services</a>
            <a href="/projects" className="hover:text-slate-900">Projects</a>
            <a href="/locations" className="hover:text-slate-900">Locations</a>
            <a href="/about" className="hover:text-slate-900">About</a>
            <a href="/careers" className="hover:text-slate-900">Careers</a>
            <a href="/blog" className="hover:text-slate-900">Blog</a>
            <a href="/contact" className="text-yellow-600 font-medium hover:underline">Contact</a>
          </nav>

          {/* Mobile menu button */}
          <MobileMenu />
        </div>
      </header>

      <main id="home" className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <section className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-slate-900">Reliable construction. Lasting value.</h1>
            <p className="mt-4 text-base sm:text-lg text-slate-700 max-w-xl">8th Element builds and renovates commercial and residential spaces with an obsessive focus on quality, safety, and timelines. From design to handover — we deliver craftsmanship you can trust.</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center rounded-md bg-yellow-600 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-yellow-700">Get a quote</a>
              <a href="mailto:hello@8thelement.com" className="inline-flex items-center rounded-md border border-slate-200 px-5 py-3 text-sm text-slate-700 hover:bg-slate-50">Email us</a>
            </div>

            <div className="mt-8 flex gap-6 text-sm text-slate-600">
              <div>
                <div className="text-xs text-slate-500">Phone</div>
                <a href="tel:+1234567890" className="font-medium text-slate-800">+1 (234) 567-890</a>
              </div>
              <div>
                <div className="text-xs text-slate-500">Location</div>
                <div className="font-medium text-slate-800">City, Country</div>
              </div>
            </div>
          </div>

          <div className="md:order-last flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-md">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-md bg-slate-100 flex items-center justify-center text-slate-700">🏗️</div>
                <div>
                  <div className="text-sm text-slate-500">Trusted by</div>
                  <div className="mt-1 flex gap-3 text-sm">
                    <span className="rounded bg-slate-50 px-2 py-1">Builders Co.</span>
                    <span className="rounded bg-slate-50 px-2 py-1">UrbanDev</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-slate-700 text-sm">
                <p className="italic">"Delivered on time and above expectations — communication was excellent throughout the project."</p>
                <p className="mt-3 text-xs text-slate-500">— Satisfied client</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mt-12 sm:mt-16">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <h2 className="text-center text-2xl font-semibold mb-8">Our Track Record</h2>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-yellow-600">250+</div>
                <div className="mt-2 text-sm text-slate-600">Completed Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-yellow-600">500+</div>
                <div className="mt-2 text-sm text-slate-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-yellow-600">15+</div>
                <div className="mt-2 text-sm text-slate-600">Awards Received</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-yellow-600">8</div>
                <div className="mt-2 text-sm text-slate-600">Locations Worldwide</div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-semibold">Our services</h2>
          <p className="mt-2 text-slate-600">End-to-end construction services tailored to your project's scale and goals.</p>

          <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-yellow-100 flex items-center justify-center text-yellow-700">🔨</div>
                <div className="font-medium">General Contracting</div>
              </div>
              <p className="mt-3 text-sm text-slate-600">From foundations to final finishes — project management with accountability.</p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-yellow-100 flex items-center justify-center text-yellow-700">🏗️</div>
                <div className="font-medium">Renovation & Fit-out</div>
              </div>
              <p className="mt-3 text-sm text-slate-600">Commercial and residential refurbishments with minimal disruption.</p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded bg-yellow-100 flex items-center justify-center text-yellow-700">📐</div>
                <div className="font-medium">Design & Consultancy</div>
              </div>
              <p className="mt-3 text-sm text-slate-600">Value engineering, estimating, and constructible design solutions.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-semibold">Recent projects</h2>
          <p className="mt-2 text-slate-600">A selection of our recent work across sectors.</p>

          <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <article key={i} className="rounded-lg bg-white p-4 shadow-sm">
                <div className="h-36 w-full rounded-md bg-slate-100 flex items-center justify-center text-slate-400">Project image</div>
                <h3 className="mt-3 font-medium">Project {i + 1}</h3>
                <p className="mt-2 text-sm text-slate-600">Brief description, scope and outcome highlights for the project.</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-16 rounded-xl bg-white p-6 shadow-md">
          <h2 className="text-2xl font-semibold">Contact us</h2>
          <p className="mt-2 text-slate-600">Tell us about your project and we'll respond with a tailored proposal.</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-slate-700">Email</p>
              <a href="mailto:hello@8thelement.com" className="mt-1 block font-medium text-slate-900">hello@8thelement.com</a>

              <p className="mt-4 text-sm text-slate-700">Phone</p>
              <a href="tel:+1234567890" className="mt-1 block font-medium text-slate-900">+1 (234) 567-890</a>
            </div>

            <form action="mailto:hello@8thelement.com" method="post" encType="text/plain" className="space-y-3">
              <div>
                <label className="sr-only">Name</label>
                <input type="text" name="name" placeholder="Your name" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="sr-only">Email</label>
                <input type="email" name="email" placeholder="Email address" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="sr-only">Message</label>
                <textarea name="message" rows={4} placeholder="Tell us about your project" className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div className="flex items-center gap-3">
                <button type="submit" className="inline-flex items-center rounded-md bg-yellow-600 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-700">Send inquiry</button>
                <span className="text-xs text-slate-500">Or email us directly at <a href="mailto:hello@8thelement.com" className="underline">hello@8thelement.com</a></span>
              </div>
            </form>
          </div>
        </section>

        <footer className="mt-16 border-t border-slate-200 pt-8 text-sm text-slate-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <div className="font-medium">8th Element</div>
                <div className="mt-2 text-sm text-slate-600">© {new Date().getFullYear()} 8th Element. All rights reserved.</div>
              </div>

              <div>
                <div className="font-medium">Company</div>
                <ul className="mt-2 space-y-2">
                  <li><a href="/about" className="hover:underline">About</a></li>
                  <li><a href="/careers" className="hover:underline">Careers</a></li>
                  <li><a href="/blog" className="hover:underline">Blog</a></li>
                </ul>
              </div>

              <div>
                <div className="font-medium">Support & Info</div>
                <ul className="mt-2 space-y-2">
                  <li><a href="/contact" className="hover:underline">Contact</a></li>
                  <li><a href="/locations" className="hover:underline">Locations</a></li>
                  <li><a href="/privacy" className="hover:underline">Privacy</a></li>
                  <li><a href="/terms" className="hover:underline">Terms</a></li>
                </ul>
                <div className="mt-4 text-sm text-slate-700">
                  <div>hello@8thelement.com</div>
                  <div className="mt-1">+1 (234) 567-890</div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
