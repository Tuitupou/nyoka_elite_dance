const Family = () => {
  const familyMembers = [
    {
      name: "Nyoka Talakai",
      role: "Founder & Lead Instructor",
      description: "The heart and soul of our dance family, Nyoka brings decades of experience and passion for Polynesian culture. Her dedication to preserving authentic traditions and sharing the beauty of Tahitian dance has inspired countless students.",
      image: "👑",
      specialties: ["Traditional Tahitian Dance", "Cultural Education", "Costume Design", "Performance Choreography"]
    },
    {
      name: "Lisa",
      role: "Senior Instructor",
      description: "Lisa has grown up immersed in Polynesian dance culture and brings youthful energy and modern creativity to our classes. She specializes in intermediate and advanced instruction, helping students perfect their technique.",
      image: "🌺",
      specialties: ["Intermediate Dance", "Youth Programs", "Performance Training", "Costume Coordination"]
    },
    {
      name: "Edwina",
      role: "Dance Instructor",
      description: "Edwina combines traditional knowledge with contemporary dance elements, creating a unique blend that appeals to dancers of all ages. Her warm personality makes her a favorite among our beginner students.",
      image: "🏵️",
      specialties: ["Beginner Dance", "Children's Classes", "Cultural Workshops", "Community Events"]
    },
    {
      name: "Liahona",
      role: "Assistant Instructor",
      description: "The youngest of the family, Liahona brings fresh perspectives and innovative ideas to our dance programs. She's passionate about making Polynesian dance accessible and enjoyable for everyone.",
      image: "✨",
      specialties: ["Youth Programs", "Social Media", "Event Planning", "Student Support"]
    }
  ]

  return (
    <section id="family" className="section-padding bg-gradient-to-b from-gray-900 to-amber-800">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Meet Our <span className="text-yellow-400">Dance Family</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just instructors – we're a family passionate about sharing the beauty and 
            tradition of Polynesian dance with our community.
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {familyMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-polynesian-yellow/30 hover:border-polynesian-yellow/60 transition-all duration-300 transform hover:scale-105 group"
            >
              {/* Member Header */}
              <div className="text-center mb-6">
                <div className="text-5xl mb-4 group-hover:animate-bounce">
                  {member.image}
                </div>
                <h3 className="text-2xl font-display font-semibold text-polynesian-yellow mb-2">
                  {member.name}
                </h3>
                <span className="inline-block bg-polynesian-yellow/20 text-polynesian-yellow px-3 py-1 rounded-full text-sm font-medium border border-polynesian-yellow/30">
                  {member.role}
                </span>
              </div>

              {/* Member Description */}
              <p className="text-gray-300 text-center mb-6 leading-relaxed">
                {member.description}
              </p>

              {/* Specialties */}
              <div className="space-y-3">
                <h4 className="text-white font-semibold text-center mb-4">Specialties:</h4>
                <div className="grid grid-cols-1 gap-2">
                  {member.specialties.map((specialty, specialtyIndex) => (
                    <div key={specialtyIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-polynesian-yellow rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm">{specialty}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Family Story Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-polynesian-yellow/20 to-polynesian-gold/20 rounded-2xl p-8 border border-polynesian-yellow/30 max-w-4xl mx-auto">
            <h3 className="text-2xl font-display font-semibold text-polynesian-yellow mb-6">
              Our Family Story
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="text-left space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  What started as a mother's passion for her cultural heritage has grown into a 
                  thriving dance community. Nyoka began teaching her daughters the traditional 
                  dances of their ancestors, and together they've created something truly special.
                </p>
                
                <p className="text-gray-300 leading-relaxed">
                  Today, our family continues to grow – not just with blood relatives, but with 
                  every student who joins our classes. We believe that dance has the power to 
                  bring people together, preserve culture, and create lasting friendships.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-polynesian-yellow rounded-full flex items-center justify-center">
                    <span className="text-polynesian-dark font-bold text-xl">N</span>
                  </div>
                  <div className="text-2xl text-polynesian-yellow">+</div>
                  <div className="w-16 h-16 bg-polynesian-gold rounded-full flex items-center justify-center">
                    <span className="text-polynesian-dark font-bold text-xl">L</span>
                  </div>
                  <div className="text-2xl text-polynesian-yellow">+</div>
                  <div className="w-16 h-16 bg-polynesian-gold rounded-full flex items-center justify-center">
                    <span className="text-polynesian-dark font-bold text-xl">E</span>
                  </div>
                  <div className="text-2xl text-polynesian-yellow">+</div>
                  <div className="w-16 h-16 bg-polynesian-gold rounded-full flex items-center justify-center">
                    <span className="text-polynesian-dark font-bold text-xl">L</span>
                  </div>
                </div>
                
                <p className="text-white font-semibold text-center">
                  = One Amazing Dance Family
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-display font-semibold text-white mb-6">
            Join Our Dance Family Today
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Whether you're a complete beginner or an experienced dancer, there's a place for you 
            in our welcoming community. Come experience the joy of Polynesian dance with us!
          </p>
          <a href="#contact" className="btn-primary">
            Start Your Dance Journey
          </a>
        </div>
      </div>
    </section>
  )
}

export default Family
