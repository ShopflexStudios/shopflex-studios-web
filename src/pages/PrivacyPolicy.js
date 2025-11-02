import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Helmet } from 'react-helmet';

const PrivacyPolicy = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reset any previous animations and ensure elements are visible
      gsap.set('.page-title, .policy-section, .policy-content', {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'all'
      });

      // Page title animation
      gsap.fromTo('.page-title', 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );

      // Policy sections animation
      gsap.fromTo('.policy-section', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.2,
          delay: 0.3,
          ease: 'power2.out'
        }
      );

      // Policy content animation
      gsap.fromTo('.policy-content', 
        { opacity: 0, y: 20 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1,
          delay: 0.5,
          ease: 'power2.out'
        }
      );
    }, pageRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      <Helmet>
        <title>Privacy Policy - ShopFlex Studios</title>
        <meta name="description" content="At ShopFlex Studios, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our website and services." />
        <meta property="og:title" content="Privacy Policy - ShopFlex Studios" />
        <meta property="og:description" content="At ShopFlex Studios, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our website and services." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com/privacy-policy" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy Policy - ShopFlex Studios" />
        <meta name="twitter:description" content="At ShopFlex Studios, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our website and services." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
      </Helmet>
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
        <div className="section-padding">
          <div className="container-max text-center">
            <h1 className="page-title text-5xl md:text-6xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              At ShopFlex Studios, we take your privacy seriously. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our website and services.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max max-w-4xl mx-auto">
            <div className="policy-section bg-dark-secondary rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white mb-8">1. Information We Collect</h2>
              <div className="policy-content text-gray-300 mb-8">
                <p className="mb-4">We may collect personal information such as:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your name, email, phone number</li>
                  <li>Business or project details you provide via our contact form or Google Form</li>
                  <li>Analytics data (through tools like Google Analytics or Meta Pixel)</li>
                </ul>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">2. How We Use Your Information</h2>
              <div className="policy-content text-gray-300 mb-8">
                <p className="mb-4">We use your data to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Respond to your inquiries and project requests</li>
                  <li>Improve our website and services</li>
                  <li>Send updates if you opt-in to receive them</li>
                </ul>
                <p>We do not sell or rent your personal data.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">3. Cookies & Analytics</h2>
              <div className="policy-content text-gray-300 mb-8">
                <p>We use cookies to track website usage and improve performance. Third-party tools like Google Analytics and Meta Pixel may collect data to help us analyze visitor behavior.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">4. Third-Party Services</h2>
              <div className="policy-content text-gray-300 mb-8">
                <p className="mb-4">We may use trusted third-party tools to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Embed forms (e.g., Google Forms)</li>
                  <li>Manage website performance</li>
                </ul>
                <p>These services are governed by their own privacy policies.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">5. Your Rights</h2>
              <div className="policy-content text-gray-300 mb-8">
                <p>You can request to access, correct, or delete any personal data we hold about you by contacting us at: <a href="mailto:contact@shopflexstudios.com" className="text-white hover:text-gray-300 underline">contact@shopflexstudios.com</a>.</p>
              </div>

              <h2 className="text-3xl font-bold text-white mb-8">6. Changes to This Policy</h2>
              <div className="policy-content text-gray-300">
                <p>We may update this Privacy Policy as needed. Changes will be reflected on this page with a revised update date.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
