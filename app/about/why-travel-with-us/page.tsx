export default function WhyTravelWithUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Why Travel With Us</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Discover what sets Top Tanzania Safaris apart and why we're the preferred choice for discerning travelers
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Unmatched Expertise</h2>
              <p className="text-lg text-gray-700 mb-6">
                Our team consists of local Tanzanian experts who have spent their lives exploring and 
                understanding the country's diverse ecosystems, wildlife behaviors, and cultural nuances.
              </p>
              <p className="text-lg text-gray-700">
                With decades of combined experience in wildlife guiding, conservation, and hospitality, 
                we offer insights and access that only true insiders can provide.
              </p>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Expertise Image</span>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Local Knowledge",
                description: "Born and raised in Tanzania, our guides know the best spots and times for wildlife viewing."
              },
              {
                title: "Safety First",
                description: "Comprehensive safety protocols and well-maintained vehicles ensure your peace of mind."
              },
              {
                title: "Sustainable Tourism",
                description: "We actively support conservation projects and local community initiatives."
              },
              {
                title: "Tailored Experiences",
                description: "Every safari is customized to match your interests, pace, and preferences."
              },
              {
                title: "Quality Accommodations",
                description: "We partner with the best eco-lodges and camps that meet our sustainability standards."
              },
              {
                title: "24/7 Support",
                description: "Round-the-clock assistance from booking to completion of your journey."
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Commitment to You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Exceptional Service</h3>
              <p className="text-lg text-gray-700">
                From your first inquiry to your final farewell, we provide personalized attention and 
                seamless coordination to ensure your Tanzanian adventure exceeds expectations.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Value for Money</h3>
              <p className="text-lg text-gray-700">
                Transparent pricing with no hidden costs. We deliver premium experiences at fair prices, 
                ensuring you get the best value for your investment in memories.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
