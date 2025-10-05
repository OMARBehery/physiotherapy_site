export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Welcome to RahmaFit Clinic!
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                RahmaFit is a premier physiotherapy clinic dedicated to providing comprehensive 
                and personalised care for all our service users. Our mission is to help you 
                achieve optimal health and well-being through evidence-based physiotherapy 
                practices, innovative treatment techniques, and a patient-centred approach.
              </p>
              <p>
                At RahmaFit, we are more than just a clinic. We are a community committed to 
                supporting you on your journey to better health. Whether you&apos;re recovering 
                from an injury, managing a chronic condition, or looking to improve your 
                overall well-being, we are here to help you every step of the way.
              </p>
              <p>
                Our experienced team of physiotherapists uses the latest techniques and 
                state-of-the-art equipment to ensure you receive the best possible care. 
                We believe in treating the whole person, not just the symptoms, and work 
                closely with you to develop personalized treatment plans that fit your 
                lifestyle and goals.
              </p>
            </div>
            
            <div className="mt-8">
              <a
                href="#contact"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-block"
              >
                Learn More About Us
              </a>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Why Choose RahmaFit?
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Evidence-Based Treatment</h4>
                  <p className="text-gray-600 text-sm">Latest research-backed physiotherapy techniques</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Personalized Care</h4>
                  <p className="text-gray-600 text-sm">Customized treatment plans for each patient</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Advanced Equipment</h4>
                  <p className="text-gray-600 text-sm">State-of-the-art therapeutic devices</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Experienced Team</h4>
                  <p className="text-gray-600 text-sm">Licensed and experienced physiotherapists</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
