"use client";

import { useState } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ContactForm } from "../components/ContactForm";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: any) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Email sent successfully:', data);
        setSubmitted(true);
        
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error('Failed to send email:', data.error);
        alert('Failed to send message. Please try again or call us directly.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-12 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-2 text-4xl font-bold">Contact Us</h1>
          <p className="text-teal-100">Get in touch for repair services or inquiries</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Contact Information */}
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">Get in Touch</h2>
              <div className="space-y-6">
                <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">📍 Address</h3>
                  <p className="text-gray-700">FixMitra Service Center<br />123 Main Street<br />New Delhi, India</p>
                </div>

                <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">📞 Phone</h3>
                  <p className="text-gray-700">
                    <a href="tel:+911234567890" className="text-teal-700 hover:text-teal-900 active:text-teal-950 font-medium transition-colors">
                      +91 1234 567890
                    </a>
                  </p>
                </div>

                <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">📧 Email</h3>
                  <p className="text-gray-700">
                    <a href="mailto:support@fixmitra.com" className="text-teal-700 hover:text-teal-900 active:text-teal-950 font-medium transition-colors">
                      support@fixmitra.com
                    </a>
                  </p>
                </div>

                <div className="rounded-lg bg-gradient-to-br from-white to-slate-50 p-6 border-2 border-teal-200 hover:border-teal-400 transition-all duration-200">
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">⏰ Working Hours</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li><strong>Monday - Friday:</strong> 9:00 AM - 7:00 PM</li>
                    <li><strong>Saturday:</strong> 10:00 AM - 6:00 PM</li>
                    <li><strong>Sunday:</strong> Closed</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">Send us a Message</h2>
              
              {submitted && (
                <div className="mb-6 rounded-lg bg-teal-50 border-2 border-teal-200 p-4 text-teal-700">
                  <p className="font-semibold">✓ Thank you for reaching out!</p>
                  <p className="text-sm">We'll get back to you within 24 hours.</p>
                </div>
              )}

              <Suspense fallback={<div className="p-4 text-center text-gray-600">Loading form...</div>}>
                <ContactForm 
                  onSubmit={handleSubmit} 
                  isSubmitting={isSubmitting} 
                  submitted={submitted}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-700 to-teal-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Quick Response Guaranteed</h2>
          <p className="mb-8 text-lg text-teal-100">
            We'll respond to your inquiry within 24 hours
          </p>
          <Link 
            href="/services"
            className="inline-block rounded-lg bg-white px-8 py-3 font-medium text-teal-700 hover:bg-slate-100 active:scale-95 transition-all duration-200"
          >
            View Our Services
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
