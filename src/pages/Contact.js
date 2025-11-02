import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { Helmet } from 'react-helmet';

const Contact = () => {
  const pageRef = useRef(null);
  const formRef = useRef(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isFormLoaded, setIsFormLoaded] = useState(false);
  const [formLoadError, setFormLoadError] = useState(false);


  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reset any previous animations and ensure elements are visible
      gsap.set('.page-title, .contact-section, .process-step, .cta-content', {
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

      // Contact sections animation
      gsap.fromTo('.contact-section', 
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

      // Process steps animation
      gsap.fromTo('.process-step', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.2,
          delay: 0.5,
          ease: 'power2.out'
        }
      );

      // CTA content animation
      gsap.fromTo('.cta-content', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.2,
          delay: 0.7,
          ease: 'power2.out'
        }
      );

    }, pageRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  const contactInfo = [
    {
      title: 'Email',
      value: 'contact@shopflexstudios.com',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: 'Phone',
      value: '+20 150 588 4490',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      )
    },
    {
      title: 'Location',
      value: 'Egypt',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  const handleFormLoad = useCallback(() => {
    setIsFormVisible(true);
    setIsFormLoaded(true);
    setFormLoadError(false);
  }, []);

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/shopflexstudios/',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=61566202610274',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/201505884490',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
    },
  ];


  const processSteps = [
    {
      step: '01',
      title: 'We\'ll review your project requirements',
      description: 'Our team carefully analyzes your needs, goals, and vision for your Shopify store.'
    },
    {
      step: '02',
      title: 'Schedule a consultation call to discuss details',
      description: 'We\'ll have a detailed conversation about your brand, target audience, and specific requirements.'
    },
    {
      step: '03',
      title: 'Provide a detailed proposal and timeline',
      description: 'You\'ll receive a comprehensive proposal with project scope, timeline, and investment details.'
    },
    {
      step: '04',
      title: 'Start building your amazing Shopify store',
      description: 'Once approved, our team begins crafting your custom Shopify store with regular updates.'
    }
  ];

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      <Helmet>
        <title>Get in Touch | ShopFlex Studios</title>
        <meta name="description" content="Have a project in mind? Fill our form and let's build something great together." />
        <meta property="og:title" content="Get in Touch | ShopFlex Studios" />
        <meta property="og:description" content="Have a project in mind? Fill our form and let's build something great together." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com/contact" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Get in Touch | ShopFlex Studios" />
        <meta name="twitter:description" content="Have a project in mind? Fill our form and let's build something great together." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
        <link rel="preconnect" href="https://docs.google.com" />
        <link rel="preconnect" href="https://forms.google.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
      </Helmet>
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
        <div className="section-padding">
          <div className="container-max text-center">
            <h1 className="page-title text-5xl md:text-6xl font-bold mb-6">
              Let's Work Together
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Ready to transform your brand with a powerful Shopify store? 
              Let's discuss your project and create something amazing together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Sections - Restructured for mobile */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max">
            {/* Flex container for mobile reordering */}
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16">
              {/* Left Column - Contact Form */}
              <div className="contact-section lg:sticky lg:top-20">
                <h2 className="text-3xl font-bold text-white mb-8">
                  Start Your Project
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Fill out the form below with your project details, and we'll get back to you within 24 hours.
                </p>
                
                {/* Google Form Embed */}
                <div ref={formRef} className="bg-dark-secondary rounded-2xl p-8 lg:sticky lg:top-20">
                  {!isFormVisible ? (
                    <div className="flex items-center justify-center h-64">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                    </div>
                  ) : (
                    <>
                      {!isFormLoaded && !formLoadError && (
                        <div className="flex flex-col items-center justify-center absolute inset-0 z-10 bg-dark-secondary rounded-lg">
                          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                          <span className="mt-4 text-gray-400">Loading form...</span>
                          <button 
                            onClick={() => window.open('https://forms.gle/1H9hoUDR2wcVibeY7', '_blank')}
                            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                          >
                            Open Form in New Tab
                          </button>
                        </div>
                      )}
                      {formLoadError && (
                        <div className="flex flex-col items-center justify-center absolute inset-0 z-10 bg-dark-secondary rounded-lg">
                          <p className="text-gray-400 mb-4 text-center">
                            The form is taking longer than expected to load.
                          </p>
                          <button 
                            onClick={() => window.open('https://forms.gle/1H9hoUDR2wcVibeY7', '_blank')}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                          >
                            Open Form in New Tab
                          </button>
                        </div>
                      )}
                      <iframe
                        src="https://forms.gle/1H9hoUDR2wcVibeY7"
                        width="100%"
                        height="600"
                        frameBorder="0"
                        marginHeight="0"
                        marginWidth="0"
                        title="Project Inquiry Form"
                        onLoad={handleFormLoad}
                        loading="lazy"
                        style={{ display: (isFormVisible && !formLoadError) ? 'block' : 'none' }}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Right Column - Other Sections */}
              <div className="flex flex-col gap-8">
                {/* What Happens Next Section */}
                <section className="py-10 bg-dark-secondary rounded-2xl">
                  <div className="px-4 sm:px-6 lg:px-8">
                    <div className="container-max">
                      <h2 className="cta-content text-3xl md:text-4xl font-bold text-center mb-10">
                        What happens next?
                      </h2>
                      
                      <div className="max-w-2xl mx-auto">
                        <div className="space-y-6">
                          {processSteps.map((step, index) => (
                            <div key={index} className="process-step flex items-start space-x-4">
                              <div className="flex-shrink-0 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center font-bold text-sm">
                                {step.step}
                              </div>
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-white mb-1">{step.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Get In Touch Section */}
                <div>
                  <h2 className="text-3xl font-bold text-white mb-8">
                    Get In Touch
                  </h2>
                  
                  {/* Contact Info Cards */}
                  <div className="space-y-6 mb-12">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-center space-x-4 p-6 bg-dark-secondary rounded-xl card-hover">
                        <div className="text-white">
                          {info.icon}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold mb-1">{info.title}</h3>
                          <p className="text-gray-400">{info.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Based in Egypt Section */}
                <div className="bg-dark-secondary rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Based in Egypt</h3>
                  <p className="text-gray-300 leading-relaxed">
                    We work with clients globally, providing Shopify development services with a focus on quality, performance, and results-driven design.
                  </p>
                </div>

                {/* Shopify Note */}
                <div className="bg-dark-secondary rounded-2xl p-8">
                  <p className="text-gray-300 leading-relaxed text-center">
                    We exclusively build on Shopify to ensure speed, flexibility, and long-term growth for our clients.
                  </p>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-6">Follow Us</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-dark-secondary rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-110"
                        aria-label={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
       
      
    </div>
  );
};

export default Contact;
