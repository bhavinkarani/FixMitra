import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-teal-100 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              <span className="text-teal-400">FIX</span>
              <span className="text-amber-400">MITRA</span>
            </h3>
            <p className="text-sm text-gray-400">
              Your Handy Buddy for all device repair needs. Professional, quick, and affordable solutions.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/services#mobile" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Mobile Repair</Link></li>
              <li><Link href="/services#laptop" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Laptop Service</Link></li>
              <li><Link href="/services#tablet" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Tablet Repair</Link></li>
              <li><Link href="/services#kitchen" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Kitchen Appliances</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Contact</Link></li>
              <li><a href="mailto:support@fixmitra.com" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Email</a></li>
              <li><a href="tel:+1234567890" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Call Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="hover:text-teal-400 active:text-teal-300 transition-colors duration-200">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 py-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} FixMitra. All rights reserved. | Your Handy Buddy</p>
        </div>
      </div>
    </footer>
  );
}
