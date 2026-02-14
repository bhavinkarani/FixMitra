import Link from "next/link";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { FloatingTile } from "../../components/FloatingTile";

export default function KitchenAppliancesPage() {
  const products = [
    { icon: "⚡", title: "Microwave Repair", description: "Fix heating, sensor, and component issues" },
    { icon: "🧊", title: "Refrigerator Service", description: "Cooling, compressor, and thermostat repairs" },
    { icon: "🍳", title: "Gas Stove Repair", description: "Burner, ignition, and regulator service" },
    { icon: "🌊", title: "Washing Machine", description: "Motor, drum, and water seal repairs" },
    { icon: "☀️", title: "Dishwasher Service", description: "Spray arm, pump, and heating element fixes" },
    { icon: "🔥", title: "Oven Repair", description: "Heating element, thermostat, and timer fixes" },
    { icon: "🥤", title: "Water Purifier", description: "Filter replacement and sanitization service" },
    { icon: "🧊", title: "Mixer Grinder", description: "Motor, blade, and jar assembly repairs" },
    { icon: "📺", title: "Cooktop Repair", description: "Induction and electric cooktop fixes" },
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
            <span className="text-gray-900 font-medium">Kitchen Appliances</span>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">🍳 Kitchen Appliance Repair</h1>
          <p className="text-teal-100">Expert repair services for all kitchen appliances</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gradient-to-br from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="text-center text-gray-700 text-lg mb-8">
              Select the kitchen appliance that needs repair
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {products.map((product) => (
              <FloatingTile
                key={product.title}
                icon={product.icon}
                title={product.title}
                description={product.description}
                href={`/contact?service=kitchen-appliances&product=${encodeURIComponent(product.title)}`}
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
              <div className="text-3xl mb-3">🔧</div>
              <h3 className="font-bold text-gray-900 mb-2">Professional Service</h3>
              <p className="text-sm text-gray-600">Trained technicians for all appliances</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="font-bold text-gray-900 mb-2">Genuine Parts</h3>
              <p className="text-sm text-gray-600">Original spare parts used in all repairs</p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
              <div className="text-3xl mb-3">🛡️</div>
              <h3 className="font-bold text-gray-900 mb-2">Full Warranty</h3>
              <p className="text-sm text-gray-600">6-month warranty on all kitchen repairs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Kitchen Appliance Acting Up?</h2>
          <Link 
            href="/contact?service=kitchen-appliances"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 hover:text-teal-800 hover:shadow-lg hover:shadow-teal-400/30 active:scale-95 transition-all duration-200"
          >
            Book Service Today
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
