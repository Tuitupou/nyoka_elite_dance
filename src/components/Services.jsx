const Services = () => {
  const services = [
    {
      title: "Beginner Tahitian Dance",
      description: "Perfect for newcomers to Polynesian dance. Learn basic movements, rhythm, and cultural context in a supportive environment.",
      icon: "🌺",
      features: ["Basic dance steps", "Rhythm training", "Cultural introduction", "Group practice"],
      level: "Beginner"
    },
    {
      title: "Intermediate Tahitian Dance",
      description: "Build upon your foundation with more complex choreography, advanced techniques, and performance preparation.",
      icon: "🏵️",
      features: ["Advanced choreography", "Performance skills", "Costume preparation", "Solo work"],
      level: "Intermediate"
    },
    {
      title: "Advanced Tahitian Dance",
      description: "Master the art of Tahitian dance with professional-level training, complex routines, and performance opportunities.",
      icon: "👑",
      features: ["Master choreography", "Performance leadership", "Teaching skills", "Competition prep"],
      level: "Advanced"
    },
    {
      title: "Cultural Workshops",
      description: "Immerse yourself in Polynesian culture through workshops on history, music, costume making, and traditional practices.",
      icon: "🌺",
      features: ["Cultural history", "Music appreciation", "Costume creation", "Traditional practices"],
      level: "All Levels"
    }
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-amber-800 to-gray-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Our <span className="text-yellow-400">Dance Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From beginners to advanced dancers, we offer comprehensive Tahitian dance instruction 
            that honors tradition while building confidence and community.
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/30 hover:border-yellow-400/60 transition-all duration-300 transform hover:scale-105 group"
            >
              {/* Service Header */}
              <div className="text-center mb-6">
                <div className="text-4xl mb-4 group-hover:animate-bounce">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-semibold text-yellow-400 mb-2">
                  {service.title}
                </h3>
                <span className="inline-block bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium border border-yellow-400/30">
                  {service.level}
                </span>
              </div>

              {/* Service Description */}
              <p className="text-gray-300 text-center mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Service Features */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold text-center mb-4">What You'll Learn:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action */}
              <div className="text-center mt-6">
                <a 
                  href="#contact" 
                  className="inline-block bg-yellow-400/20 text-yellow-400 px-6 py-2 rounded-lg border border-yellow-400/30 hover:bg-yellow-400 hover:text-gray-900 transition-all duration-300 font-medium"
                >
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 rounded-2xl p-8 border border-yellow-400/30 max-w-4xl mx-auto">
            <h3 className="text-2xl font-display font-semibold text-yellow-400 mb-4">
              Why Choose Our Classes?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Flexible Scheduling</h4>
                <p className="text-gray-300 text-sm">Classes available throughout the week to fit your schedule</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Small Group Classes</h4>
                <p className="text-gray-300 text-sm">Personalized attention with limited class sizes</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h4 className="text-white font-semibold mb-2">Performance Opportunities</h4>
                <p className="text-gray-300 text-sm">Showcase your skills at cultural events and performances</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
