export default function Team() {
  const teamMembers = [
    {
      name: "Dr. Sarah Ahmed",
      title: "Senior Physiotherapist",
      specialization: "Orthopedic & Sports Injuries",
      experience: "10+ years",
      image: "👩‍⚕️"
    },
    {
      name: "Dr. Mohamed Hassan",
      title: "Lead Physiotherapist",
      specialization: "Neurological Rehabilitation",
      experience: "8+ years",
      image: "👨‍⚕️"
    },
    {
      name: "Dr. Fatma Ali",
      title: "Specialist Physiotherapist",
      specialization: "Manual Therapy & Pain Management",
      experience: "6+ years",
      image: "👩‍⚕️"
    },
    {
      name: "Dr. Ahmed Youssef",
      title: "Sports Physiotherapist",
      specialization: "Athletic Performance & Recovery",
      experience: "7+ years",
      image: "👨‍⚕️"
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Meet our experienced and dedicated team of physiotherapists who are committed to your recovery and well-being.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">
                  {member.title}
                </p>
                <p className="text-gray-600 text-sm mb-3">
                  {member.specialization}
                </p>
                <div className="bg-green-50 px-3 py-1 rounded-full inline-block">
                  <span className="text-green-700 text-sm font-medium">
                    {member.experience}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Why Our Team Stands Out
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Licensed Professionals</h4>
                <p className="text-gray-600 text-sm">All therapists are fully licensed and certified</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Continuous Education</h4>
                <p className="text-gray-600 text-sm">Regular training on latest techniques</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Patient-Centered Care</h4>
                <p className="text-gray-600 text-sm">Personalized treatment for every patient</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
