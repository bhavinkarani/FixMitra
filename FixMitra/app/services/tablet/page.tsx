import Link from "next/link";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { FloatingTile } from "../../components/FloatingTile";

export default function TabletRepairsPage() {
  const products = [
    { icon: "🖥️", title: "Screen Replacement", description: "Fix cracked or broken tablet displays" },
    { icon: "🔋", title: "Battery Replacement", description: "Restore your tablet's battery performance" },
    { icon: "🔌", title: "Charging Port Repair", description: "Fix charging issues and damaged ports" },
    { icon: "🔗", title: "Hinge Repair", description: "Repair damaged hinges on foldable tablets" },
    { icon: "✨", title: "Glass Protection", description: "Replace tempered glass and protective layers" },
    { icon: "🔄", title: "Software Updates", description: "Install latest OS and security updates" },
    { icon: "💾", title: "Data Recovery", description: "Recover data from damaged tablets" },
    { icon: "🔊", title: "Speaker Service", description: "Fix audio and speaker problems" },
    { icon: "📡", title: "Connectivity Issues", description: "Repair WiFi and Bluetooth problems" },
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
            <span className="text-gray-900 font-medium">Tablet Repairs</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">📱 Tablet Repair Services</h1>
          <p className="text-teal-100">Expert repairs for iPad, Samsung, and all tablets</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gradient-to-br from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="text-center text-gray-700 text-lg mb-8">
              Choose the repair service for your tablet
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {products.map((product) => (
              <FloatingTile
                key={product.title}
                icon={product.icon}
                title={product.title}
                description={product.description}
                href={`/contact?service=tablet&product=${encodeURIComponent(product.title)}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-16 border-t border-purple-200">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-gradient-to-br from-orange-50 to-amber-50 p-6 border-2 border-orange-200">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="font-bold text-gray-900 mb-2">Free Diagnosis</h3>
              <p className="text-sm text-gray-600">Thorough tablet diagnostics at no cost</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 p-6 border-2 border-green-200">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-bold text-gray-900 mb-2">Precise Work</h3>
              <p className="text-sm text-gray-600">Careful repairs with precision tools</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 p-6 border-2 border-blue-200">
              <div className="text-3xl mb-3">💵</div>
              <h3 className="font-bold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-sm text-gray-600">Clear quotes before any work begins</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Tablet Not Working?</h2>
          <Link 
            href="/contact?service=tablet"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Schedule Service
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
