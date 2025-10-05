'use client';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative pt-16 min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundColor: "#16a34a",
        minHeight: "100vh"
      }}
    >
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      ></div>
      
      {/* Content Layer */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-left max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
            <span className="text-black">Rahma</span><span className="text-green-600">Fit</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-black mb-8 drop-shadow-lg">
            Your way to get back fit
          </h2>
          <p className="text-lg md:text-xl text-black mb-10 max-w-3xl mx-auto drop-shadow-md">
            Premier physiotherapy clinic dedicated to providing comprehensive and personalized care 
            for all our service users. We help you achieve optimal health and well-being through 
            evidence-based physiotherapy practices.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#services"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View Services
            </a>
            <a
              href="tel:+201005577889"
              className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-white hover:bg-green-50 transition-colors shadow-lg hover:shadow-xl"
            >
              Call Us Now
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
