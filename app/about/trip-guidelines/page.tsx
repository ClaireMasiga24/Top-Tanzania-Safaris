export default function TripGuidelines() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Trip Guidelines</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Essential information to ensure a safe, comfortable, and memorable Tanzanian safari experience
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Preparing for Your Safari</h2>
            <p className="text-lg text-gray-700 mb-6">
              A successful safari requires careful preparation. These guidelines will help you make the most 
              of your Tanzanian adventure while ensuring your safety and comfort throughout the journey.
            </p>
          </div>

          {/* Guidelines Sections */}
          <div className="space-y-12">
            {/* Health & Safety */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Health & Safety</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Medical Requirements</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Yellow fever vaccination certificate (if traveling from endemic areas)</li>
                    <li>• Malaria prophylaxis recommended</li>
                    <li>• Comprehensive travel insurance including medical evacuation</li>
                    <li>• Bring personal medications and basic first aid supplies</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Safety Protocols</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Always follow your guide's instructions</li>
                    <li>• Remain in vehicles during game drives</li>
                    <li>• Keep a safe distance from wildlife</li>
                    <li>• Stay hydrated and use sun protection</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* What to Pack */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">What to Pack</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Clothing</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Neutral-colored clothing (khaki, green, brown)</li>
                    <li>• Lightweight, breathable fabrics</li>
                    <li>• Warm layers for early mornings and evenings</li>
                    <li>• Comfortable walking shoes and sandals</li>
                    <li>• Rain jacket (seasonal)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Essentials</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• High SPF sunscreen and lip balm</li>
                    <li>• Insect repellent</li>
                    <li>• Binoculars and camera equipment</li>
                    <li>• Power bank and universal adapters</li>
                    <li>• Reusable water bottle</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Wildlife Viewing Etiquette */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Wildlife Viewing Etiquette</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Respect Wildlife</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Maintain safe distances from all animals</li>
                    <li>• Never feed wildlife</li>
                    <li>• Avoid loud noises and sudden movements</li>
                    <li>• Follow park rules and your guide's instructions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Photography Guidelines</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Use camera silence mode when possible</li>
                    <li>• Avoid flash photography near animals</li>
                    <li>• Be patient and wait for natural behaviors</li>
                    <li>• Respect other guests' viewing opportunities</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Cultural Sensitivity */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Cultural Sensitivity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Respect Local Customs</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Ask permission before photographing people</li>
                    <li>• Dress modestly when visiting villages</li>
                    <li>• Learn basic Swahili greetings</li>
                    <li>• Respect local traditions and beliefs</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">Community Interaction</h4>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Support local artisans and businesses</li>
                    <li>• Be open to cultural exchanges</li>
                    <li>• Listen and learn from local stories</li>
                    <li>• Follow community guidelines during visits</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Important Notes</h2>
          <div className="bg-gray-800 rounded-lg p-8">
            <ul className="text-gray-300 space-y-4">
              <li>• All guidelines are subject to change based on current conditions and regulations</li>
              <li>• Your safety is our top priority - please follow all instructions from your guide</li>
              <li>• Weather conditions can change rapidly - be prepared for various scenarios</li>
              <li>• We reserve the right to modify itineraries for safety or operational reasons</li>
              <li>• Contact us with any questions or concerns before your departure</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
