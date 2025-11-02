export default function Tours() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Safari Tours</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Discover unforgettable safari experiences in Tanzania's most spectacular destinations
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Safari Tours</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              From classic wildlife safaris to specialized adventures, we offer a range of tours 
              designed to showcase the best of Tanzania's natural wonders.
            </p>
          </div>

          {/* Tour Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Classic Wildlife Safaris",
                description: "Experience the Great Migration and Big Five in iconic national parks",
                image: "/images/classic-safari.jpg"
              },
              {
                title: "Gorilla Trekking Adventures",
                description: "Journey to see mountain gorillas in their natural habitat",
                image: "/images/gorilla-trekking.jpg"
              },
              {
                title: "Luxury Safari Experiences",
                description: "Premium accommodations and exclusive wildlife viewing",
                image: "/images/luxury-safari.jpg"
              },
              {
                title: "Family Safari Packages",
                description: "Kid-friendly adventures with educational experiences",
                image: "/images/family-safari.jpg"
              },
              {
                title: "Photography Safaris",
                description: "Designed for photographers with expert guidance",
                image: "/images/photography-safari.jpg"
              },
              {
                title: "Cultural & Community Tours",
                description: "Connect with local communities and traditions",
                image: "/images/cultural-tour.jpg"
              }
            ].map((tour, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Tour Image</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{tour.title}</h3>
                  <p className="text-gray-700 mb-4">{tour.description}</p>
                  <button className="w-full bg-[#6A8D3D] hover:bg-[#1ABC9C] text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Ready to Start Your Adventure?</h2>
          <p className="text-lg text-gray-700 mb-8">
            Contact our safari experts to customize your perfect Tanzanian adventure
          </p>
          <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
