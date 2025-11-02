export default function ResponsibleTravel() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Responsible Travel</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Committed to sustainable tourism that benefits both people and nature
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Commitment to Sustainability</h2>
              <p className="text-lg text-gray-700 mb-6">
                At Top Tanzania Safaris, we believe that tourism should be a force for good. 
                Our responsible travel policy ensures that every journey we create leaves a positive 
                impact on Tanzania's ecosystems, wildlife, and local communities.
              </p>
              <p className="text-lg text-gray-700">
                We go beyond simply minimizing our environmental footprint - we actively contribute 
                to conservation efforts and community development projects throughout Tanzania.
              </p>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Sustainability Image</span>
            </div>
          </div>

          {/* Sustainability Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Environmental Conservation",
                description: "Supporting wildlife protection, habitat restoration, and reducing our carbon footprint through eco-friendly practices."
              },
              {
                title: "Community Empowerment",
                description: "Creating economic opportunities for local communities through fair employment and supporting local businesses."
              },
              {
                title: "Cultural Preservation",
                description: "Respecting and celebrating Tanzania's diverse cultures while promoting authentic cultural exchanges."
              }
            ].map((pillar, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{pillar.title}</h3>
                <p className="text-gray-700">{pillar.description}</p>
              </div>
            ))}
          </div>

          {/* Our Practices */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Our Sustainable Practices</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Environmental Initiatives</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Partnering with eco-certified lodges and camps</li>
                  <li>• Using fuel-efficient safari vehicles</li>
                  <li>• Implementing waste reduction and recycling programs</li>
                  <li>• Supporting anti-poaching and wildlife conservation projects</li>
                  <li>• Promoting responsible wildlife viewing practices</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Community Support</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Employing local guides and staff</li>
                  <li>• Sourcing supplies from local businesses</li>
                  <li>• Supporting community schools and healthcare</li>
                  <li>• Promoting cultural tourism that benefits local communities</li>
                  <li>• Fair wages and training opportunities for staff</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Travel with Purpose</h2>
          <p className="text-xl text-gray-300 mb-8">
            Choose Top Tanzania Safaris for an unforgettable journey that makes a positive difference
          </p>
          <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300">
            Plan Your Sustainable Safari
          </button>
        </div>
      </section>
    </div>
  );
}
