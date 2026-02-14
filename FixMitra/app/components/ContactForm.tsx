"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const SERVICE_PRODUCTS: Record<string, string[]> = {
  mobile: ["Screen Replacement", "Battery Replacement", "Charging Port Repair", "Speaker Repair", "Microphone Repair", "Water Damage Recovery", "Software Troubleshooting", "Face ID / Touch ID", "Network Issues"],
  laptop: ["Keyboard Replacement", "Screen Repair", "SSD / HDD Replacement", "RAM Upgrade", "Battery Replacement", "Cooling System Repair", "Charger & Power Port", "Operating System", "Motherboard Repair"],
  tablet: ["Screen Replacement", "Battery Replacement", "Charging Port Repair", "Hinge Repair", "Glass Protection", "Software Updates", "Data Recovery", "Speaker Service", "Connectivity Issues"],
  "kitchen-appliances": ["Microwave Repair", "Refrigerator Service", "Gas Stove Repair", "Washing Machine", "Dishwasher Service", "Oven Repair", "Water Purifier", "Mixer Grinder", "Cooktop Repair"],
};

interface ContactFormProps {
  onSubmit: (formData: any) => void;
  isSubmitting: boolean;
  submitted: boolean;
}

export function ContactForm({ onSubmit, isSubmitting, submitted }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    product: "",
    deviceType: "",
    message: "",
  });
  
  const [availableProducts, setAvailableProducts] = useState<string[]>([]);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const productParam = searchParams.get("product");
    
    if (serviceParam) {
      setFormData(prev => ({
        ...prev,
        service: serviceParam
      }));
      
      const products = SERVICE_PRODUCTS[serviceParam as keyof typeof SERVICE_PRODUCTS] || [];
      setAvailableProducts(products);
      
      if (productParam) {
        setFormData(prev => ({
          ...prev,
          product: decodeURIComponent(productParam)
        }));
      }
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (name === "service") {
      const products = SERVICE_PRODUCTS[value as keyof typeof SERVICE_PRODUCTS] || [];
      setAvailableProducts(products);
      setFormData(prev => ({
        ...prev,
        product: ""
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold text-gray-900">Send us a Message</h2>
      
      {submitted && (
        <div className="mb-6 rounded-lg bg-teal-50 border-2 border-teal-200 p-4 text-teal-700">
          <p className="font-semibold">✓ Thank you for reaching out!</p>
          <p className="text-sm">We'll get back to you within 24 hours.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none"
            placeholder="+91 9876543210"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-900 mb-1">
            Service Type *
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-teal-500 focus:outline-none transition-colors"
          >
            <option value="">Select a service</option>
            <option value="mobile">Mobile Repair</option>
            <option value="laptop">Laptop Service</option>
            <option value="tablet">Tablet Repair</option>
            <option value="kitchen-appliances">Kitchen Appliances</option>
          </select>
        </div>

        {formData.service && availableProducts.length > 0 && (
          <div>
            <label htmlFor="product" className="block text-sm font-medium text-gray-900 mb-1">
              Specific Service / Product
            </label>
            <select
              id="product"
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 focus:border-teal-500 focus:outline-none transition-colors"
            >
              <option value="">Select a specific service</option>
              {availableProducts.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="deviceType" className="block text-sm font-medium text-gray-900 mb-1">
            Device Type / Model
          </label>
          <input
            type="text"
            id="deviceType"
            name="deviceType"
            value={formData.deviceType}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none"
            placeholder="e.g., iPhone 13, Samsung Galaxy S21"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-teal-500 focus:outline-none"
            placeholder="Tell us about your device issue..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-gradient-to-r from-teal-700 to-teal-600 px-6 py-3 font-medium text-white hover:from-teal-800 hover:to-teal-700 hover:shadow-lg hover:shadow-teal-400/50 active:scale-95 active:shadow-inner transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-teal-700"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
