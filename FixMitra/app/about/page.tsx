import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">About FixMitra</h1>
          <p className="text-teal-100">Your Trusted Device Repair Partner</p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-8 border-2 border-teal-200">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">Our Story</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">
                FixMitra was founded with a simple mission: to provide reliable, affordable, and professional device repair services to our community. We believe that technology should work for you, not against you.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With years of combined experience in device repair and customer service, our team is dedicated to getting your devices back in perfect working condition quickly and efficiently.
              </p>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-8 border-2 border-teal-200">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">Our Mission</h2>
              <p className="mb-4 text-gray-700 leading-relaxed">
                To deliver exceptional device repair services with integrity, expertise, and customer satisfaction at the core of everything we do.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We're committed to using genuine parts, employing certified technicians, and maintaining transparent pricing to earn your trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Our Core Values</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🎯", title: "Excellence", description: "We strive for excellence in every repair" },
              { icon: "✨", title: "Integrity", description: "Honest service and transparent pricing" },
              { icon: "⚡", title: "Speed", description: "Quick turnaround times without compromising quality" },
              { icon: "❤️", title: "Customer First", description: "Your satisfaction is our priority" },
            ].map((value) => (
              <div key={value.title} className="rounded-lg bg-white p-6 shadow-md border border-teal-200 hover:border-teal-400 transition-all duration-200">
                <div className="mb-3 text-4xl">{value.icon}</div>
                <h3 className="mb-2 font-bold text-gray-900">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Why Choose Us</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { number: "100+", label: "Devices Repaired" },
              { number: "50+", label: "Happy Customers" },
              { number: "10+", label: "Years Experience" },
              { number: "24/7", label: "Support Available" },
              { number: "100%", label: "Quality Guarantee" },
              { number: "0%", label: "Hidden Charges" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-8 text-center border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
                <div className="mb-2 text-4xl font-bold text-teal-700">{stat.number}</div>
                <p className="font-semibold text-gray-900">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-gradient-to-br from-white to-slate-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Our Expertise</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">Devices We Service</h3>
              <ul className="space-y-3">
                {["iPhone & iOS Devices", "Samsung & Android Phones", "Laptops & Desktops", "iPads & Tablets", "Smartwatches", "Gaming Consoles"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="font-bold text-teal-600">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">Certifications & Training</h3>
              <ul className="space-y-3">
                {["Certified Technicians", "Regular Training Programs", "Latest Tools & Equipment", "Industry Standards", "Quality Assurance", "Customer Service Excellence"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="font-bold text-teal-600">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Get in Touch with Us</h2>
          <p className="mb-8 text-lg text-teal-100">
            Have questions? We'd love to hear from you
          </p>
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
