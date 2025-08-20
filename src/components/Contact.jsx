const Contact = () => {
  const socialMedia = [
    {
      name: "Facebook",
      icon: "📘",
      url: "#",
      description: "Follow us for updates, photos, and dance videos"
    },
    {
      name: "Instagram",
      icon: "📷",
      url: "#",
      description: "See our latest performances and behind-the-scenes moments"
    },
    {
      name: "TikTok",
      icon: "🎵",
      url: "#",
      description: "Watch short dance clips and tutorials"
    }
  ]

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-amber-800 to-gray-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Get in <span className="text-yellow-400">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your Polynesian dance journey? We'd love to hear from you! 
            Contact us to learn more about our classes or to schedule your first session.
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-semibold text-polynesian-yellow mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-polynesian-yellow/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-polynesian-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <p className="text-gray-300">[Your Phone Number Here]</p>
                    <p className="text-sm text-gray-400">Available for calls and text messages</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-polynesian-yellow/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-polynesian-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <p className="text-gray-300">[Your Email Address Here]</p>
                    <p className="text-sm text-gray-400">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-polynesian-yellow/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-polynesian-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Location</h4>
                    <p className="text-gray-300">[Your Studio Address Here]</p>
                    <p className="text-sm text-gray-400">Conveniently located with parking available</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-polynesian-yellow/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-polynesian-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Class Hours</h4>
                    <p className="text-gray-300">Monday - Saturday</p>
                    <p className="text-sm text-gray-400">Morning, afternoon, and evening sessions available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-polynesian-yellow/30">
            <h3 className="text-2xl font-display font-semibold text-polynesian-yellow mb-6">
              Send Us a Message
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-white font-medium mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 bg-white/10 border border-polynesian-yellow/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-polynesian-yellow focus:ring-2 focus:ring-polynesian-yellow/20 transition-all duration-300"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-white font-medium mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 bg-white/10 border border-polynesian-yellow/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-polynesian-yellow focus:ring-2 focus:ring-polynesian-yellow/20 transition-all duration-300"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-white/10 border border-polynesian-yellow/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-polynesian-yellow focus:ring-2 focus:ring-polynesian-yellow/20 transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-white/10 border border-polynesian-yellow/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-polynesian-yellow focus:ring-2 focus:ring-polynesian-yellow/20 transition-all duration-300"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  className="w-full px-4 py-3 bg-white/10 border border-polynesian-yellow/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-polynesian-yellow focus:ring-2 focus:ring-polynesian-yellow/20 transition-all duration-300 resize-none"
                  placeholder="Tell us about your interest in Polynesian dance..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-display font-semibold text-polynesian-yellow mb-8">
            Follow Us on Social Media
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {socialMedia.map((platform, index) => (
              <a
                key={index}
                href={platform.url}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-6 border border-polynesian-yellow/30 hover:border-polynesian-yellow/60 transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">
                  {platform.icon}
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">
                  {platform.name}
                </h4>
                <p className="text-gray-300 text-sm">
                  {platform.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
