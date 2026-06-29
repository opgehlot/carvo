import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';

const services = [
  {
    title: 'Vehicle Management',
    description: 'Register and manage all your vehicles in one place — details, documents, and service records always at hand.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0H3m10 0h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V19a1 1 0 01-1 1h-1" />
    ),
  },
  {
    title: 'Service Booking',
    description: 'Book maintenance or repairs online. Pick your preferred date and time — we handle the rest.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    ),
  },
  {
    title: 'Real-Time Tracking',
    description: 'Follow your service from booking to completion. Know exactly when your vehicle is ready.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
  },
  {
    title: 'Expert Mechanics',
    description: 'Skilled, verified mechanics assigned to your job — quality work you can trust every time.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    ),
  },
  {
    title: 'Maintenance & Repairs',
    description: 'Oil changes, brake service, engine diagnostics, and more — full care for your car.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
    ),
  },
  {
    title: 'Service History',
    description: 'Complete records of every service visit. Stay organized and plan ahead with confidence.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    ),
  },
];

const repairServices = [
  'Oil Change & Filter Replacement',
  'Brake Inspection & Repair',
  'Engine Diagnostics',
  'AC Service & Repair',
  'Battery Check & Replacement',
  'Tire Rotation & Alignment',
  'General Maintenance',
  'Emergency Breakdown Support',
];

const steps = [
  { step: '01', title: 'Explore Our Services', description: 'Browse what Carvo offers — vehicle care, booking, tracking, and expert mechanics.' },
  { step: '02', title: 'Login When Ready', description: 'Interested? Click Login, sign in to your account, and access your personal dashboard.' },
  { step: '03', title: 'Book & Track', description: 'Book a service, get a mechanic assigned, and track progress until your car is ready.' },
];

const benefits = [
  'Easy online booking — no phone calls needed',
  'Transparent status updates at every step',
  'Trusted mechanics with verified expertise',
  'Secure account with role-based access',
  'Works on mobile, tablet, and desktop',
  'Full service history in one place',
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white blur-3xl" />
          <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-primary-300 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-100 backdrop-blur-sm">
              Complete Vehicle Care Platform
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your one-stop solution for{' '}
              <span className="text-primary-200">vehicle services</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-100 sm:text-xl">
              Carvo is a vehicle management platform where you can book repairs, track service status, manage your cars, and connect with expert mechanics — all in one place.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#services" className="w-full rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50 sm:w-auto">
                View Our Services
              </a>
              <a href="#about" className="w-full rounded-lg border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto">
                What We Do
              </a>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-3 gap-4 sm:gap-8">
            {[
              { value: '500+', label: 'Services Completed' },
              { value: '50+', label: 'Expert Mechanics' },
              { value: '24/7', label: 'Online Booking' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 px-4 py-5 text-center backdrop-blur-sm sm:px-6">
                <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-primary-200 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About - What we do */}
      <section id="about" className="bg-white py-20 dark:bg-gray-800/50 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              What does Carvo do?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              Carvo is a smart vehicle service platform. We help car owners manage their vehicles, book maintenance and repairs online, assign trusted mechanics, and track every service from start to finish — without any hassle.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'For Car Owners', desc: 'Add your vehicles, book services, and track repair status anytime.' },
              { title: 'For Mechanics', desc: 'Get assigned jobs, update repair progress, and manage work efficiently.' },
              { title: 'For Admins', desc: 'Manage users, mechanics, bookings, vehicles, and business reports.' },
              { title: 'For Everyone', desc: 'Simple, secure, and comfortable experience on any device.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800">
                <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              Services we provide
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              From online booking to expert repairs — here is everything Carvo offers for your vehicle.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:border-primary-200 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:hover:border-primary-800"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition group-hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {service.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-primary-100 bg-primary-50 p-8 dark:border-primary-900 dark:bg-primary-900/20 sm:p-10">
            <h3 className="text-center text-xl font-semibold text-gray-900 dark:text-white">
              Repair & maintenance services
            </h3>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
              Book any of these services through Carvo after you login
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {repairServices.map((service) => (
                <div key={service} className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm text-gray-700 shadow-sm dark:bg-gray-800 dark:text-gray-300">
                  <svg className="h-4 w-4 shrink-0 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-white py-20 dark:bg-gray-800/50 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              First explore our services, then login when you are ready.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((item, index) => (
              <div key={item.step} className="relative text-center">
                {index < steps.length - 1 && (
                  <div className="absolute left-[60%] top-8 hidden h-0.5 w-[80%] bg-gradient-to-r from-primary-200 to-primary-100 md:block dark:from-primary-800 dark:to-primary-900" />
                )}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-xl font-bold text-white shadow-lg shadow-primary-600/30">
                  {item.step}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Carvo */}
      <section id="why-carvo" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                Why drivers choose Carvo
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                We built Carvo to take the hassle out of vehicle maintenance. No more guessing, waiting, or wondering — just clear, comfortable service from start to finish.
              </p>
              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                      <svg className="h-3.5 w-3.5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-gradient-to-br from-primary-500 to-primary-800 p-8 text-white shadow-2xl shadow-primary-600/20 sm:p-10">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <blockquote className="text-lg leading-relaxed text-primary-50">
                  &ldquo;Carvo made managing my car so much easier. I book services online, track progress in real time, and never worry about missing maintenance again.&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">
                    RK
                  </div>
                  <div>
                    <p className="font-medium">Rahul Kumar</p>
                    <p className="text-sm text-primary-200">Carvo customer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-primary-600 to-primary-800 px-8 py-16 text-center shadow-xl sm:px-16">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Interested? Login to get started
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-primary-100">
              Explore our services above. When you are ready, login to book services, manage your vehicles, and track repairs.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/login" className="w-full rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-primary-700 shadow-lg transition hover:bg-primary-50 sm:w-auto">
                Login Now
              </Link>
              <Link to="/signup" className="w-full rounded-lg border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto">
                New User? Sign Up
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0H3m10 0h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V19a1 1 0 01-1 1h-1" />
                </svg>
              </div>
              <span className="font-bold text-gray-900 dark:text-white">Carvo</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} Carvo. Vehicle management made comfortable.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/login" className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">Sign In</Link>
              <Link to="/signup" className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">Sign Up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
