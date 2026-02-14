import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingTile } from "../components/FloatingTile";

const services = [
  {
    id: "kitchen-appliances",
    icon: "🍳",
    title: "Kitchen Appliances",
    description: "Microwave, fridge, stove, washing machine repairs",
  },
  {
    id: "mobile",
    icon: "📱",
    title: "Mobile Repairs",
    description: "Screen, battery, charging port, and software fixes",
  },
  {
    id: "laptop",
    icon: "💻",
    title: "Laptop Service",
    description: "Keyboard, screen, storage, and performance upgrades",
  },
  {
    id: "tablet",
    icon: "📱",
    title: "Tablet Repair",
    description: "iPad, Samsung tablets, and all tablet devices",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">Our Services</h1>
          <p className="text-teal-100">Choose a category to explore our repair services</p>
        </div>
      </section>

      {/* Services Grid with Floating Tiles */}
      <section className="py-20 bg-gradient-to-br from-white to-slate-50 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
            {services.map((service) => (
              <FloatingTile
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                href={`/services/${service.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20 border-t border-teal-200">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Why Choose FixMitra?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: "⚡", title: "Fast Service", desc: "Quick turnaround times" },
              { icon: "💎", title: "Quality Parts", desc: "Genuine components used" },
              { icon: "🛡️", title: "Warranty", desc: "Service warranty included" },
              { icon: "📍", title: "Convenient", desc: "Easy location and hours" },
              { icon: "💰", title: "Affordable", desc: "Transparent pricing" },
              { icon: "👥", title: "Expert Team", desc: "Certified technicians" },
            ].map((feature) => (
              <div key={feature.title} className="rounded-lg bg-white p-6 shadow-md border border-teal-200 hover:border-teal-400 hover:shadow-lg active:shadow-inner transition-all duration-200">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <Link 
            href="/contact"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
