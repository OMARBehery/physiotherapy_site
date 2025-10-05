export default function Services() {
  const services = [
    {
      title: "Orthopedic physiotherapy",
      description: "Treatment and rehabilitation for musculoskeletal injuries."
    },
    {
      title: "Post-surgical physiotherapy",
      description: "Focused care to help patients recover from surgery, reduce pain, and regain function."
    },
    {
      title: "Sports injuries physiotherapy",
      description: "Specialized care for athletes, including injury prevention, treatment, and rehabilitation to return to sports safely."
    },
    {
      title: "Hands-on manual therapy techniques",
      description: "Including joint mobilizations, manipulations, and soft tissue work to alleviate pain and improve movement."
    },
    {
      title: "Exercise therapy and conditioning",
      description: "Customized exercise programs aimed at improving strength, flexibility, and endurance for a variety of conditions."
    },
    {
      title: "Neurological rehabilitation",
      description: "Therapy for patients with neurological conditions, focusing on improving mobility, strength, and functional independence."
    },
    {
      title: "Respiratory rehabilitation",
      description: "Specialized care for patients recovering from critical illnesses, focusing on respiratory function and overall physical rehabilitation."
    },
    {
      title: "Patient education and lifestyle advice",
      description: "Guidance on injury prevention, ergonomics, and healthy living to support overall well-being."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            RahmaFit Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive physiotherapy services designed to help you recover, rehabilitate, and achieve optimal health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300 border border-gray-200 hover:border-green-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl inline-block"
          >
            Book Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
