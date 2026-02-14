import Link from "next/link";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { FloatingTile } from "../../components/FloatingTile";

export default function LaptopRepairsPage() {
  const products = [
    { icon: "⌨️", title: "Keyboard Replacement", description: "Fix broken or unresponsive keyboard keys" },
    { icon: "🖥️", title: "Screen Repair", description: "Replace broken laptop screens and displays" },
    { icon: "💾", title: "SSD / HDD Replacement", description: "Upgrade or replace storage drives" },
    { icon: "🧠", title: "RAM Upgrade", description: "Increase laptop memory for better performance" },
    { icon: "🔋", title: "Battery Replacement", description: "Restore laptop battery life" },
    { icon: "🌡️", title: "Cooling System Repair", description: "Fix overheating and cooling fan issues" },
    { icon: "🔌", title: "Charger & Power Port", description: "Repair charging and power issues" },
    { icon: "💿", title: "Operating System", description: "Install or repair Windows, macOS, Linux" },
    { icon: "🖨️", title: "Motherboard Repair", description: "Advanced motherboard diagnostics and repair" },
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
            <span className="text-gray-900 font-medium">Laptop Repairs</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">💻 Laptop & Desktop Service</h1>
          <p className="text-teal-100">Professional repair and upgrades for all laptops</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gradient-to-br from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="text-center text-gray-700 text-lg mb-8">
              Select the service you need for your laptop or desktop
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {products.map((product) => (
              <FloatingTile
                key={product.title}
                icon={product.icon}
                title={product.title}
                description={product.description}
                href={`/contact?service=laptop&product=${encodeURIComponent(product.title)}`}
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
              <h3 className="font-bold text-gray-900 mb-2">Expert Technicians</h3>
              <p className="text-sm text-gray-600">Certified professionals with years of experience</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">⚙️</div>
              <h3 className="font-bold text-gray-900 mb-2">Quality Parts</h3>
              <p className="text-sm text-gray-600">We use genuine and quality components</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="font-bold text-gray-900 mb-2">Warranty</h3>
              <p className="text-sm text-gray-600">30-day service warranty on all repairs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Is Your Laptop Running Slow?</h2>
          <Link 
            href="/contact?service=laptop"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Get Repair Quote
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
