const About = () => {
  return (
    <section id="about" className="section-padding bg-gradient-to-b from-gray-900 to-amber-800">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            About <span className="text-yellow-400">Our Dance Family</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-yellow-400">
              Preserving Polynesian Culture Through Dance
            </h3>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              At Nyoka's Elite Polynesian Dance, we are passionate about sharing the rich cultural heritage 
              of Polynesia through the art of dance. Our journey began with a deep love for Tahitian dance 
              and a commitment to preserving its authentic traditions.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              As a family-owned and operated business, we bring generations of cultural knowledge and 
              dance expertise to every class. Our instruction goes beyond just learning steps – we teach 
              the history, meaning, and spirit behind each movement.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-white font-medium">Authentic Tahitian Dance</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-white font-medium">Cultural Education</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-white font-medium">Family Values</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-white font-medium">Community Building</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/20 rounded-2xl p-8 border border-yellow-400/30">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto animate-float">
                  <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-xl font-display font-semibold text-yellow-400">
                    Our Mission
                  </h4>
                  <p className="text-white text-sm leading-relaxed">
                    To inspire and educate through authentic Polynesian dance, fostering cultural appreciation 
                    and building a community that celebrates diversity and tradition.
                  </p>
                </div>

                <div className="flex justify-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">15+</div>
                    <div className="text-white text-sm">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">100+</div>
                    <div className="text-white text-sm">Students Taught</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">50+</div>
                    <div className="text-white text-sm">Performances</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
