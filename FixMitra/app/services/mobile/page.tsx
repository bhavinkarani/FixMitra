import Link from "next/link";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { FloatingTile } from "../../components/FloatingTile";

export default function MobileRepairsPage() {
  const products = [
    { icon: "📱", title: "Screen Replacement", description: "Fix cracked or shattered phone screens with genuine parts" },
    { icon: "🔋", title: "Battery Replacement", description: "Restore your phone's battery life with original batteries" },
    { icon: "🔌", title: "Charging Port Repair", description: "Fix charging issues and damaged charging ports" },
    { icon: "🔊", title: "Speaker Repair", description: "Restore audio quality and fix speaker problems" },
    { icon: "🎤", title: "Microphone Repair", description: "Fix microphone issues for clear calls" },
    { icon: "💧", title: "Water Damage Recovery", description: "Professional water damage repair and drying services" },
    { icon: "🖥️", title: "Software Troubleshooting", description: "Fix OS issues, bugs, and software problems" },
    { icon: "🆔", title: "Face ID / Touch ID", description: "Repair biometric sensor issues" },
    { icon: "📡", title: "Network Issues", description: "Fix WiFi, Bluetooth, and cellular connectivity" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-teal-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-teal-700 hover:text-teal-900 active:text-teal-950 transition-colors">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/services" className="text-teal-700 hover:text-teal-900 active:text-teal-950 transition-colors">Services</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Mobile Repairs</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">📱 Mobile Phone Repairs</h1>
          <p className="text-teal-100">Expert repair services for all mobile devices</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gradient-to-br from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="text-center text-gray-700 text-lg mb-8">
              Select the repair service you need for your mobile device
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {products.map((product) => (
              <FloatingTile
                key={product.title}
                icon={product.icon}
                title={product.title}
                description={product.description}
                href={`/contact?service=mobile&product=${encodeURIComponent(product.title)}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-16 border-t border-teal-200">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Quick Service</h3>
              <p className="text-sm text-gray-600">Most repairs completed within 2-24 hours</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="font-bold text-gray-900 mb-2">Quality Guarantee</h3>
              <p className="text-sm text-gray-600">All repairs come with 30-day warranty</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="font-bold text-gray-900 mb-2">Affordable Pricing</h3>
              <p className="text-sm text-gray-600">Transparent pricing with free diagnosis</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Fix Your Phone?</h2>
          <Link 
            href="/contact?service=mobile"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Book Repair Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
