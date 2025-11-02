import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Helmet } from 'react-helmet';

import WhyBuildOnShopify from '../components/WhyBuildOnShopify';

const About = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reset any previous animations and ensure elements are visible
      gsap.set('.page-title, .mission-content, .values-card, .team-card, .process-item, .stats-item, .cta-content', {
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

      // Mission content animation
      gsap.fromTo('.mission-content', 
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

      // Values cards animation
      gsap.fromTo('.values-card', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1,
          delay: 0.5,
          ease: 'power2.out'
        }
      );

      // Team cards animation
      gsap.fromTo('.team-card', 
        { opacity: 0, y: 50, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8, 
          stagger: 0.15,
          delay: 0.7,
          ease: 'back.out(1.7)'
        }
      );

      // Process items animation
      gsap.fromTo('.process-item', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.2,
          delay: 0.9,
          ease: 'power2.out'
        }
      );

      // Stats animation
      gsap.fromTo('.stats-item', 
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.15,
          delay: 1.1,
          ease: 'back.out(1.7)'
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
          delay: 1.3,
          ease: 'power2.out'
        }
      );
    }, pageRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  const teamMembers = [
    {
      name: 'Ziad',
      role: 'Founder & Creative Director',
      image: '/images/Ziad.png',
      description: 'Shopify Expert with 6+ years in e-commerce and web design. Empowering brands to launch smarter, sell faster, and grow with confidence.'
    },
    {
      name: 'Abdelrahman',
      role: 'Co-Founder & Technical Support',
      image: '/images/Abdelrahman.png',
      description: 'Technical specialist providing ongoing support and maintenance for all Shopify stores, ensuring optimal performance.'
    },
    {
      name: 'Maha',
      role: 'Co-Founder & Design Lead',
      image: '/images/maha.png',
      description: 'Creative powerhouse specializing in brand identity and user interface design. Transforms complex ideas into beautiful, functional designs.'
    },
    {
      name: 'Madonna',
      role: 'Co-Founder & Social Media Lead',
      image: '/images/madonna.png',
      description: 'Digital marketing expert who crafts compelling social media strategies that amplify brand presence and drive engagement.'
    },
    {
      name: 'Sama',
      role: 'Co-Founder & Project Manager',
      image: '/images/sama.png',
      description: 'Responsible for coordinating internal workflows and maintaining smooth project execution. Oversees timelines, team communication, and client follow-ups to ensure consistent delivery and operational clarity.'
    }
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on quality. Every project receives our full attention to detail and commitment to excellence.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Client Partnership',
      description: 'We work as partners, not just service providers. Your success is our success, and we\'re invested in your growth.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of trends and technologies to deliver cutting-edge solutions that give you a competitive advantage.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: 'Results Driven',
      description: 'Every decision we make is focused on delivering measurable results that impact your bottom line.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      <Helmet>
        <title>About Us | ShopFlex Studios</title>
        <meta name="description" content="Meet the team behind ShopFlex Studios and learn how we help local businesses grow online." />
        <meta property="og:title" content="About Us | ShopFlex Studios" />
        <meta property="og:description" content="Meet the team behind ShopFlex Studios and learn how we help local businesses grow online." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | ShopFlex Studios" />
        <meta name="twitter:description" content="Meet the team behind ShopFlex Studios and learn how we help local businesses grow online." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
      </Helmet>
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg">
        <div className="section-padding">
          <div className="container-max text-center">
            <h1 className="page-title text-5xl md:text-6xl font-bold mb-6">
              About ShopFlex Studios
            </h1>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              At ShopFlex Studios, we believe every brand deserves a powerful online presence — not just a website.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="mission-content text-4xl md:text-5xl font-bold mb-8">
                Our Mission
              </h2>
              <p className="mission-content text-xl text-gray-300 mb-12 leading-relaxed">
                Our mission is to help local businesses grow through clean, high-converting Shopify websites 
                that combine aesthetic design, intuitive user experience, and performance-driven structure.
              </p>
              <p className="mission-content text-lg text-gray-400 leading-relaxed">
                We don't just work for clients — we partner with brand owners to build digital experiences 
                that sell, scale, and last.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WhyBuildOnShopify />

      {/* Values Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="section-padding">
          <div className="container-max">
            <h2 className="mission-content text-4xl md:text-5xl font-bold text-center mb-16">
              Our Values
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="values-card bg-dark-accent p-8 rounded-xl text-center card-hover">
                  <div className="text-white mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max">
            <h2 className="mission-content text-4xl md:text-5xl font-bold text-center mb-16">
              Meet Our Team
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-card group flex">
                  <div className="bg-dark-secondary rounded-2xl overflow-hidden card-hover flex flex-col w-full">
                    {/* Member Image */}
                    <div className="relative overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-64 object-contain"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Member Info */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{member.role}</p>
                      <p className="text-gray-300 text-sm mb-6 leading-relaxed flex-grow">
                        {member.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="section-padding">
          <div className="container-max">
            <h2 className="mission-content text-4xl md:text-5xl font-bold text-center mb-16">
              Our Process
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Discovery',
                  description: 'We dive deep into your brand, goals, and target audience to understand your unique needs.'
                },
                {
                  step: '02',
                  title: 'Strategy',
                  description: 'We develop a comprehensive strategy that aligns with your business objectives and market position.'
                },
                {
                  step: '03',
                  title: 'Design & Build',
                  description: 'Our team creates stunning designs and builds a high-performance Shopify store tailored to your brand.'
                },
                {
                  step: '04',
                  title: 'Launch & Support',
                  description: 'We launch your store and provide ongoing support to ensure continued success and growth.'
                }
              ].map((process, index) => (
                <div key={index} className="process-item text-center">
                  <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{process.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    

      {/* Call to Action */}
      <section className="py-20 bg-black">
        <div className="section-padding">
          <div className="container-max text-center">
            <h2 className="cta-content text-4xl md:text-5xl font-bold mb-8">
              Ready to Work Together?
            </h2>
            <p className="cta-content text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Let's discuss your project and see how we can help bring your vision to life.
            </p>
            <a href="/contact" className="cta-content btn-primary">
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
