export default function Home() {
  return (
    <main className="min-h-screen bg-bg-primary text-cream-100 font-body overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-bg-primary/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="font-heading text-2xl font-light tracking-wide text-cream-100">
              Laura Dolan
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm text-muted">
              <a href="#services" className="hover:text-cream-100 transition-colors">Services</a>
              <a href="#about" className="hover:text-cream-100 transition-colors">About</a>
              <a href="#testimonials" className="hover:text-cream-100 transition-colors">Testimonials</a>
              <a href="#pricing" className="hover:text-cream-100 transition-colors">Pricing</a>
            </div>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gold-400 text-bg-primary rounded-full hover:bg-gold-300 transition-colors"
            >
              Book a Reading
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1777390184257-28b3fdd17782?fm=jpg&q=80&w=2000&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 via-bg-primary/80 to-bg-primary" />
          <div className="absolute inset-0 bg-gradient-radial from-gold-400/5 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <p className="inline-block text-sm tracking-[0.3em] uppercase text-gold-400 mb-8 font-medium">
              Clairvoyance & Mediumship
            </p>
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8 animate-fadeInUp delay-200">
            Clarity through
            <br />
            <span className="text-gold-300 italic">connection</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-light max-w-2xl mx-auto leading-relaxed mb-12 animate-fadeInUp delay-400">
            Intuitive guidance for individuals, groups, and corporate events. Over a decade of helping people find comfort, clarity, and meaningful connection through spirit.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp delay-600">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium bg-gold-400 text-bg-primary rounded-full hover:bg-gold-300 transition-all hover:scale-105"
            >
              Book Your Session
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium border border-white/20 text-cream-100 rounded-full hover:border-white/40 hover:bg-white/5 transition-all"
            >
              Explore Services
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-24 animate-bounce opacity-50">
            <svg className="w-5 h-5 mx-auto text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="relative py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs tracking-[0.25em] uppercase text-muted-dark mb-12">
            Trusted by organizations worldwide
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-50">
            {["Serenity Retreats", "Mindful Corp", "Lumina Events", "The Wellness Co", "Spiritual Times", "Inner Path"].map((name) => (
              <div key={name} className="text-center">
                <p className="font-heading text-lg text-muted-light italic">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Pillars / Services */}
      <section id="services" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase text-gold-400 mb-4">Services</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
              How I 123 can <span className="text-gold-300 italic">help</span>
            </h2>
            <p className="text-muted-light max-w-xl mx-auto">
              Three ways to connect with spirit, each tailored to your needs and setting.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Individual Readings */}
            <div className="group relative bg-bg-card rounded-2xl p-8 border border-white/5 hover:border-gold-400/30 transition-all duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-b from-gold-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-medium mb-4">One-to-One Readings</h3>
                <p className="text-muted-light leading-relaxed mb-6">
                  Private, intimate sessions focused entirely on your journey. Receive personal guidance, messages from loved ones, and clarity on your path forward.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    60-minute private session
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Personalised guidance
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Follow-up notes included
                  </li>
                </ul>
              </div>
            </div>

            {/* Small Groups */}
            <div className="group relative bg-bg-card rounded-2xl p-8 border border-white/5 hover:border-gold-400/30 transition-all duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-b from-gold-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-medium mb-4">Small Group Sessions</h3>
                <p className="text-muted-light leading-relaxed mb-6">
                  Gather up to four people for a shared experience. Perfect for friends, families, or small teams seeking collective insight and individual messages.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Up to 4 participants
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    90-minute session
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Interactive group dynamic
                  </li>
                </ul>
              </div>
            </div>

            {/* Platform Events */}
            <div className="group relative bg-bg-card rounded-2xl p-8 border border-gold-400/20 hover:border-gold-400/40 transition-all duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-b from-gold-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative">
                <div className="absolute top-6 right-6">
                  <span className="text-xs tracking-wider uppercase text-gold-400 bg-gold-400/10 px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-medium mb-4">Platform Events</h3>
                <p className="text-muted-light leading-relaxed mb-6">
                  Large-scale psychic experiences for audiences up to 100 people. Transformative events that bring comfort, wonder, and connection to everyone in the room.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Up to 100 attendees
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Custom event planning
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold-400" />
                    Full production support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Personal Story */}
      <section id="about" className="relative py-32 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1565492206132-b48aa1ca7ac0?fm=jpg&q=80&w=1000&auto=format&fit=crop"
                alt="Tarot reading session"
                className="rounded-2xl w-full aspect-[4/5] object-cover"
              />
            </div>
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-gold-400 mb-4">About Laura</p>
              <h2 className="font-heading text-4xl sm:text-5xl font-light mb-8 leading-tight">
                A lifelong gift,
                <br />
                <span className="text-gold-300 italic">now shared</span>
              </h2>
              <div className="space-y-6 text-muted-light leading-relaxed">
                <p>
                  I have been working as a psychic for over 11 years, developing my abilities in both mediumship and clairvoyance. Over the past 3 years, I have taken my work onto platform settings, connecting with audiences of all sizes — from small, intimate groups to events of up to 100 people.
                </p>
                <p>
                  My journey began long before I realised it, having grown up in a family of intuitively gifted women. I have always felt a little different, but over time I have come to truly embrace the uniqueness and quirkiness that comes with working alongside spirit. It is and always will be a gift.
                </p>
                <p>
                  There is nothing more rewarding to me than seeing the positive impact of a reading — helping people feel comfort, strengthened, grounded, and uplifted through their connection with spirit.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <p className="font-heading text-xl italic text-gold-300">Laura Dolan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Social Proof */}
      <section className="relative py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "11+", label: "Years of Practice" },
              { value: "2,000+", label: "Readings Completed" },
              { value: "100", label: "Max Event Capacity" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-4xl sm:text-5xl font-light text-gold-300 mb-2">{stat.value}</p>
                <p className="text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section id="testimonials" className="relative py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-gold-400 mb-4">Testimonials</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-light">
              Words from <span className="text-gold-300 italic">those connected</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-bg-card rounded-3xl p-12 md:p-16 border border-white/5">
              {/* Quote mark */}
              <div className="absolute top-8 left-8 font-heading text-8xl text-gold-400/20 leading-none">&ldquo;</div>

              <blockquote className="relative">
                <p className="font-heading text-2xl sm:text-3xl font-light leading-relaxed text-cream-100 mb-8">
                  Laura&apos;s platform event was the most profound experience our organisation has ever hosted. 
                  She brought an incredible depth of insight and warmth that left every single attendee moved. 
                  The way she connects with spirit and delivers messages with such clarity and compassion is truly extraordinary.
                </p>

                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-400/20 flex items-center justify-center">
                    <span className="font-heading text-lg text-gold-300">S</span>
                  </div>
                  <div>
                    <p className="font-medium text-cream-100">Sarah Mitchell</p>
                    <p className="text-sm text-muted">Director of Events, Serenity Wellness Group</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section id="pricing" className="relative py-32 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-gold-400 mb-4">Pricing</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-light mb-6">
              Invest in <span className="text-gold-300 italic">yourself</span>
            </h2>
            <p className="text-muted-light max-w-xl mx-auto">
              Transparent pricing for every type of session. All readings include follow-up notes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Individual */}
            <div className="bg-bg-card rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all">
              <p className="text-sm text-muted mb-2">Individual</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-heading text-4xl font-light text-cream-100">£120</span>
                <span className="text-muted">/session</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "60-minute private reading",
                  "Personal guidance & messages",
                  "Follow-up notes by email",
                  "Online or in-person",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-light">
                    <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-6 text-sm font-medium border border-white/20 text-cream-100 rounded-full hover:border-gold-400 hover:text-gold-400 transition-all">
                Get Started
              </button>
            </div>

            {/* Small Group */}
            <div className="relative bg-bg-card rounded-2xl p-8 border border-gold-400/30 hover:border-gold-400/50 transition-all">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="text-xs tracking-wider uppercase text-gold-400 bg-gold-400/10 px-4 py-1 rounded-full border border-gold-400/20">
                  Popular
                </span>
              </div>
              <p className="text-sm text-muted mb-2">Small Group</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-heading text-4xl font-light text-gold-300">£300</span>
                <span className="text-muted">/session</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "90-minute group session",
                  "Up to 4 participants",
                  "Individual & collective readings",
                  "Follow-up notes for all",
                  "Flexible scheduling",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-light">
                    <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-6 text-sm font-medium bg-gold-400 text-bg-primary rounded-full hover:bg-gold-300 transition-all">
                Get Started
              </button>
            </div>

            {/* Platform Events */}
            <div className="bg-bg-card rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all">
              <p className="text-sm text-muted mb-2">Platform Events</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-heading text-4xl font-light text-cream-100">Custom</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Up to 100 attendees",
                  "Full event planning support",
                  "Tailored to your audience",
                  "Professional production",
                  "Pre-event consultation",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-light">
                    <svg className="w-4 h-4 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 px-6 text-sm font-medium border border-white/20 text-cream-100 rounded-full hover:border-gold-400 hover:text-gold-400 transition-all">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1767132254773-72b8e48b5393?fm=jpg&q=80&w=2000&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-bg-primary/70" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl sm:text-5xl font-light mb-6">
            Ready to <span className="text-gold-300 italic">connect</span>?
          </h2>
          <p className="text-muted-light text-lg mb-10 max-w-xl mx-auto">
            Whether you&apos;re seeking personal clarity or planning a transformative event, I&apos;m here to help you find the guidance you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:laura@example.com"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium bg-gold-400 text-bg-primary rounded-full hover:bg-gold-300 transition-all hover:scale-105"
            >
              Book a Reading
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-cream-100 hover:text-gold-300 transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <a href="#" className="font-heading text-2xl font-light tracking-wide text-cream-100 block mb-4">
                Laura Dolan
              </a>
              <p className="text-muted-light max-w-sm leading-relaxed">
                Clairvoyant, medium, and intuitive guide. Helping people find clarity, comfort, and meaningful connection through spirit for over 11 years.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-cream-100 mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-muted">
                <li><a href="#services" className="hover:text-cream-100 transition-colors">Individual Readings</a></li>
                <li><a href="#services" className="hover:text-cream-100 transition-colors">Group Sessions</a></li>
                <li><a href="#services" className="hover:text-cream-100 transition-colors">Platform Events</a></li>
                <li><a href="#pricing" className="hover:text-cream-100 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-cream-100 mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-muted">
                <li><a href="#about" className="hover:text-cream-100 transition-colors">About Laura</a></li>
                <li><a href="#testimonials" className="hover:text-cream-100 transition-colors">Testimonials</a></li>
                <li><a href="mailto:laura@example.com" className="hover:text-cream-100 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-cream-100 transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-dark">
              © 2026 Laura Dolan. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-dark">
              <a href="#" className="hover:text-muted transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-muted transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
