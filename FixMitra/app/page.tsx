import Link from "next/link";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingTile } from "./components/FloatingTile";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-teal-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <h1 className="mb-2 text-5xl font-bold md:text-6xl">
              <span className="text-teal-700">FIX</span>
              <span className="text-amber-600">MITRA</span>
            </h1>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Professional Device Repair Services
          </h2>
          <p className="mb-8 text-lg text-gray-700">
            Quick, reliable, and affordable repair solutions for all your devices
          </p>
          <Link 
            href="/contact"
            className="inline-block rounded-lg bg-gradient-to-r from-teal-700 to-teal-600 px-8 py-3 font-medium text-white hover:from-teal-800 hover:to-teal-700 hover:shadow-lg hover:shadow-teal-400/50 active:scale-95 active:shadow-inner transition-all duration-200 shadow-lg"
          >
            Book a Service
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="mb-12 text-center text-gray-600 text-lg">Choose a category to explore our repair services</p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
            <FloatingTile 
              icon="🍳"
              title="Kitchen Appliances" 
              description="Microwave, fridge, stove, and more"
              href="/services/kitchen-appliances"
            />
            <FloatingTile 
              icon="📱"
              title="Mobile Repairs" 
              description="Screen, battery, charging, and software fixes"
              href="/services/mobile"
            />
            <FloatingTile 
              icon="💻"
              title="Laptop Service" 
              description="Keyboard, screen, storage, and upgrades"
              href="/services/laptop"
            />
            <FloatingTile 
              icon="📱"
              title="Tablet Repair" 
              description="iPad, Samsung tablets, and all devices"
              href="/services/tablet"
            />
          </div>
          <div className="mt-12 text-center">
            <Link 
              href="/services"
              className="inline-block text-lg font-semibold text-teal-700 hover:text-teal-900 active:text-teal-950 transition-colors duration-200"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">Why Choose FixMitra?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Expert Technicians", description: "Certified professionals with years of experience", icon: "👨‍🔧" },
              { title: "Quick Service", description: "Fast turnaround times without compromising quality", icon: "⚡" },
              { title: "Affordable Pricing", description: "Transparent pricing with no hidden charges", icon: "💰" },
              { title: "Quality Parts", description: "We use genuine and quality replacement parts", icon: "✅" },
              { title: "Warranty", description: "All repairs come with service warranty", icon: "🛡️" },
              { title: "Customer Support", description: "24/7 support for all your inquiries", icon: "📞" },
            ].map((item) => (
              <div key={item.title} className="rounded-lg bg-white p-6 shadow-md border border-teal-200 hover:border-teal-400 hover:shadow-lg active:shadow-inner transition-all duration-200">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Fix Your Device?</h2>
          <p className="mb-8 text-lg text-teal-100">
            Get expert repair service today
          </p>
          <Link 
            href="/contact"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
