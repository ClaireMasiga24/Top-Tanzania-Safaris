export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Top Tanzania Safaris</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Your trusted partner for authentic, sustainable, and unforgettable Tanzanian safari experiences
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6">
                Founded with a passion for Tanzania's incredible wildlife and rich cultural heritage, 
                Top Tanzania Safaris has been crafting exceptional safari experiences for discerning travelers 
                from around the world.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our team of local experts brings decades of combined experience in wildlife conservation, 
                hospitality, and cultural tourism. We believe that the best safaris are those that create 
                meaningful connections between travelers, local communities, and the natural world.
              </p>
              <p className="text-lg text-gray-700">
                Every journey we design is carefully curated to showcase Tanzania's breathtaking landscapes, 
                diverse wildlife, and vibrant cultures while ensuring sustainable tourism practices that 
                benefit both people and nature.
              </p>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">About Us Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-700">
                To provide authentic, sustainable, and transformative safari experiences that connect 
                travelers with Tanzania's incredible wildlife and cultures while supporting conservation 
                efforts and local communities.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-700">
                To be Tanzania's leading eco-luxury safari operator, recognized for our commitment to 
                exceptional service, sustainable tourism, and creating life-changing experiences for our guests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainability",
                description: "We prioritize eco-friendly practices and support conservation initiatives that protect Tanzania's natural heritage."
              },
              {
                title: "Authenticity",
                description: "We provide genuine cultural experiences and wildlife encounters that reflect the true spirit of Tanzania."
              },
              {
                title: "Excellence",
                description: "We maintain the highest standards of service, safety, and guest satisfaction in everything we do."
              }
            ].map((value, index) => (
              <div key={index} className="text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
