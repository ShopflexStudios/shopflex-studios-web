import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Helmet } from 'react-helmet';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import WhyBuildOnShopify from '../components/WhyBuildOnShopify';

const Home = () => {
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Reset all elements to visible state first
    gsap.set(['.hero-title', '.hero-subtitle', '.hero-cta', '.project-card', '.gsap-fade-in'], {
      opacity: 1,
      y: 0,
      scale: 1,
      clearProps: 'all'
    });

    // Kill any existing ScrollTriggers
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    // Hero section animations
    const tl = gsap.timeline();
    tl.fromTo('.hero-title', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    )
    .fromTo('.hero-subtitle', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo('.hero-cta', 
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.3'
    );

    // Projects slider animation
    gsap.fromTo('.project-card', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: projectsRef.current,
          start: 'top 80%',
        }
      }
    );

    // Fade in animations
    gsap.fromTo('.gsap-fade-in', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.gsap-fade-in',
          start: 'top 85%',
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [location]);

  const featuredProjects = [
    {
      name: 'Aurelin',
      industry: 'Jewelry & Accessories',
      image: '/images/aurelin-thumb.jpg',
      url: 'https://aurelineg.com',
      description: 'Elegant jewelry brand with premium mobile-first design'
    },
    {
      name: 'Elena Cosmetics',
      industry: 'Beauty & Personal Care',
      image: '/images/elena-thumb.jpg',
      url: 'https://elenacosmeticseg.com',
      description: 'Elegant beauty brand with clean mobile-first design'
    },
    {
      name: 'Adaan',
      industry: 'Women\'s Fashion',
      image: '/images/adaan-thumb.jpg',
      url: 'https://adaaneg.com',
      description: 'Feminine fashion brand with engagement-focused layout'
    }
    

  ];

  const testimonials = [
    {
      name: 'Alaa',
      company: 'Q-San Luxury',
      text: 'ShopFlex Studios brought our brand to life perfectly. The site feels calm, clean, and elegant — exactly the vibe we wanted for Q-San Luxury. Customers love how easy it is to browse and shop!',
      rating: 5,
      image: '/images/Q-San-logo.png',
    },
    {
      name: 'Mayar',
      company: 'Second Chance',
      text: 'They totally got our streetwear vision and built a site that feels bold, confident, and super easy to use. Couldn’t ask for better!',
      rating: 5,
      image: '/images/secondchance.jpg',
    },
    {
      name: 'Celine',
      company: 'Aurelin Accessories',
      text: 'Working with ShopFlex Studios was honestly such a smooth ride. They really listened to what we wanted and turned it into something even better than we imagined. The site looks amazing, it’s fast, and that custom upload feature they built for us is just brilliant. Couldn’t be happier.',
      rating: 5,
      image: '/images/aurelin-thumb.jpg',
    },
    {
      name: 'Fareda',
      company: 'Elena Cosmetics',
      text: 'ShopFlex Studios transformed our vision into a stunning Shopify store. The attention to detail and mobile optimization exceeded our expectations.',
      rating: 5,
      image: '/images/elena-thumb.jpg'
    },
    {
      name: 'Dina',
      company: 'Adaan Fashion',
      text: 'The team understood our brand perfectly. The website captures our bold aesthetic while being incredibly user-friendly.',
      rating: 5,
      image: '/images/adaan-thumb.jpg'
    },
    {
      name: 'Adham',
      company: 'Toji Streetwear',
      text: 'We wanted a raw, street-inspired vibe and ShopFlex Studios nailed it. The site feels bold, fast, and speaks directly to our audience.',
      rating: 5,
      image: '/images/toji-thumb.jpg'
    },
    {
      name: 'Minoura',
      company: 'Pura Fashion',
      text: 'I asked for something simple, clean, and easy to manage. What they delivered was exactly that — minimal, elegant, and on-brand from top to bottom.',
      rating: 5,
      image: '/images/pura-thumb.jpg',
    }

  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>ShopFlex Studios | Shopify Website Experts in Egypt</title>
        <meta name="description" content="Building custom Shopify websites or upgrading your existing one. Simple solutions for smarter business growth." />
        <meta property="og:title" content="ShopFlex Studios | Shopify Website Experts in Egypt" />
        <meta property="og:description" content="Building custom Shopify websites or upgrading your existing one. Simple solutions for smarter business growth." />
        <meta property="og:image" content="%PUBLIC_URL%/logo192.png" />
        <meta property="og:url" content="https://shopflexstudios.com" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ShopFlex Studios | Shopify Website Experts in Egypt" />
        <meta name="twitter:description" content="Building custom Shopify websites or upgrading your existing one. Simple solutions for smarter business growth." />
        <meta name="twitter:image" content="%PUBLIC_URL%/logo192.png" />
      </Helmet>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-bg via-dark-secondary to-dark-bg overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-12 translate-y-1/2"></div>
        </div>
        
        <div className="section-padding relative z-10 text-center">
          <div className="container-max">
            <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Building powerful
              <br />
              <span className="text-gradient">Shopify stores</span>
              <br />
              that sell.
            </h1>
            <p className="hero-subtitle text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
              We create digital experiences that help brands grow, sell smarter, and stand out in the competitive e-commerce landscape.
            </p>
            <Link to="/portfolio" className="hero-cta btn-primary inline-block">
              See Our Work
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About ShopFlex Studios */}
      <section className="py-20 bg-dark-secondary">
        <div className="section-padding">
          <div className="container-max">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="gsap-fade-in text-4xl md:text-5xl font-bold mb-8">
                About ShopFlex Studios
              </h2>
              <p className="gsap-fade-in animation-delay-200 text-xl text-gray-300 mb-12 leading-relaxed">
                ShopFlex Studios is a creative web agency specialized in building high-performance 
                Shopify websites for local brands in Egypt and beyond. We don't just build online 
                stores — we create powerful digital experiences that help brands grow, sell smarter, 
                and stand out.
              </p>
              
              <div className="gsap-fade-in animation-delay-400">
                <h3 className="text-2xl font-semibold mb-8 text-white">What makes us different?</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
                  {[
                    {
                      title: '100% focus on Shopify',
                      description: 'Specialized expertise in Shopify development and optimization'
                    },
                    {
                      title: 'No-code-friendly solutions',
                      description: 'Easy-to-manage stores that you can update without technical knowledge'
                    },
                    {
                      title: 'Custom dashboard setups',
                      description: 'Tailored admin interfaces for streamlined store management'
                    },
                    {
                      title: 'Fast mobile-first designs',
                      description: 'Optimized for speed and mobile user experience'
                    },
                    {
                      title: 'Built-in SEO',
                      description: 'Search engine optimized from day one for better visibility'
                    },
                    {
                      title: 'Bilingual support',
                      description: 'Arabic/English support with live chat and analytics ready'
                    }
                  ].map((feature, index) => (
                    <div key={index} className="bg-dark-accent p-6 rounded-lg card-hover">
                      <h4 className="font-semibold text-white mb-3">{feature.title}</h4>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Build on Shopify Section */}
      <WhyBuildOnShopify />

      {/* Featured Projects Slider */}
      <section ref={projectsRef} className="py-20">
        <div className="section-padding">
          <div className="container-max">
            <h2 className="gsap-fade-in text-4xl md:text-5xl font-bold text-center mb-16">
              Featured Projects
            </h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">

              {featuredProjects.map((project, index) => (
                <div 
                  key={index} 
                  className={`project-card group ${index >= 2 ? 'hidden lg:block' : ''}`}
                >
                  <div className="bg-dark-secondary rounded-lg overflow-hidden card-hover flex flex-col h-full">
                    <div className="h-48 bg-gray-800 relative overflow-hidden">
                      <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-white mb-2 text-lg lg:text-xl">{project.name}</h3>
                      <p className="text-sm text-gray-400 mb-3">{project.industry}</p>
                      <p className="text-sm text-gray-300">{project.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/portfolio" className="btn-secondary">
                View All Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      

      {/* Testimonials Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="section-padding">
          <div className="container-max">
            <h2 className="gsap-fade-in text-4xl md:text-5xl font-bold text-center mb-16">
              What Our Clients Say
            </h2>
            
            {/* Desktop Grid Layout */}
            <div className="hidden lg:grid grid-cols-4 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="gsap-fade-in bg-dark-accent p-8 rounded-lg card-hover flex flex-col h-full" style={{animationDelay: `${index * 200}ms`, minHeight: '360px'}}>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic flex-grow">"{testimonial.text}"</p>
                  <div className="flex items-center mt-auto">
                    <img src={testimonial.image} alt={testimonial.company} className="w-10 h-10 rounded-full mr-3 object-cover" />
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Mobile/Tablet Carousel */}
            <div className="lg:hidden">
              <Swiper
                modules={[Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                slidesPerGroup={1}
                navigation={true}
                loop={true}
                className="testimonial-swiper"
              >
                {testimonials.map((testimonial, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-dark-accent p-8 rounded-lg card-hover flex flex-col h-full">
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-gray-300 mb-6 italic flex-grow">"{testimonial.text}"</p>
                      <div className="flex items-center mt-auto">
                        <img src={testimonial.image} alt={testimonial.company} className="w-10 h-10 rounded-full mr-3 object-cover" />
                        <div>
                          <div className="font-semibold text-white">{testimonial.name}</div>
                          <div className="text-sm text-gray-400">{testimonial.company}</div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-action Section */}
      <section className="py-20">
        <div className="section-padding">
          <div className="container-max text-center">
            <h2 className="gsap-fade-in text-4xl md:text-6xl font-bold mb-8">
              Let's Build Something Great.
            </h2>
            <p className="gsap-fade-in animation-delay-200 text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Ready to transform your brand with a powerful Shopify store? 
              Let's discuss your project and create something amazing together.
            </p>
            <Link to="/contact" className="gsap-fade-in animation-delay-400 btn-primary">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
