export default function Devices() {
  const devices = [
    {
      name: "ASA Laser Therapy",
      description: "ASA Laser Therapy works by emitting focused laser light that penetrates deep into the affected tissues, enhancing metabolic activity, increasing blood flow, and reducing inflammation.",
      image: "🔬"
    },
    {
      name: "Gymna Shockwave",
      description: "Shockwave therapy delivers mechanical energy in the form of acoustic waves directly to the treatment area, stimulating the body's natural healing processes and enhancing collagen production.",
      image: "⚡"
    },
    {
      name: "Indiba TECAR Therapy",
      description: "The Indiba TECAR therapy machine accelerates healing and reduces pain through deep tissue regeneration using radiofrequency energy.",
      image: "📡"
    },
    {
      name: "Continuous Passive Motion (CPM) Therapy",
      description: "The CPM machine is designed to move the joint continuously and passively in a controlled manner, keeping the joint in motion and promoting healing.",
      image: "🔄"
    },
    {
      name: "Electrotherapy",
      description: "Electrotherapy works by delivering controlled electrical impulses through electrodes placed on the skin, promoting pain relief and reducing inflammation.",
      image: "⚡"
    },
    {
      name: "Ultrasound Therapy",
      description: "Ultrasound therapy utilizes high-frequency sound waves to penetrate deep into tissues, stimulating cellular repair and improving blood flow.",
      image: "🔊"
    },
    {
      name: "Game Ready Cryotherapy",
      description: "Game Ready Cryotherapy combines cold therapy with active compression to accelerate recovery from injuries and surgeries.",
      image: "❄️"
    },
    {
      name: "Dry Needling",
      description: "Dry needling is a modern treatment used by physical therapists to relieve pain, reduce muscle tension, and improve mobility by inserting thin needles into specific trigger points.",
      image: "🪡"
    },
    {
      name: "Cupping Therapy",
      description: "Cupping therapy involves placing cups on the skin to create suction, improving circulation, alleviating muscle tension, and promoting overall wellness.",
      image: "🥤"
    }
  ];

  return (
    <section id="devices" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Advanced Therapeutic Devices
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            State-of-the-art equipment and cutting-edge technology to provide you with the most effective treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {devices.map((device, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-green-300 hover:transform hover:-translate-y-1"
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">{device.image}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {device.name}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">
                {device.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-blue-50 p-8 rounded-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Experience the Difference
            </h3>
            <p className="text-gray-600 mb-6">
              Our advanced therapeutic devices are carefully selected to provide the most effective treatments. 
              Each device is operated by our trained professionals to ensure safe and optimal results.
            </p>
            <a
              href="#contact"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl inline-block"
            >
              Schedule Your Treatment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
