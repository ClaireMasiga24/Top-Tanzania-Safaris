export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & Conditions</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Important information about booking and traveling with Top Tanzania Safaris
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            {/* Booking & Payments */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Booking & Payments</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  To confirm your booking, a deposit of 30% of the total tour cost is required. 
                  The balance is due 60 days before departure. For bookings made within 60 days 
                  of departure, full payment is required at the time of booking.
                </p>
                <p className="text-lg text-gray-700">
                  We accept payments via bank transfer, credit card, or other agreed-upon methods. 
                  All prices are quoted in US dollars unless otherwise specified.
                </p>
              </div>
            </div>

            {/* Cancellations & Refunds */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Cancellations & Refunds</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Cancellation charges apply as follows:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• More than 60 days before departure: Deposit forfeited</li>
                  <li>• 59-30 days before departure: 50% of total cost</li>
                  <li>• 29-15 days before departure: 75% of total cost</li>
                  <li>• 14 days or less before departure: 100% of total cost</li>
                </ul>
                <p className="text-lg text-gray-700">
                  Refunds will be processed within 30 days of cancellation notification. 
                  No refunds will be made for unused services or early departures.
                </p>
              </div>
            </div>

            {/* Changes & Amendments */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Changes & Amendments</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Changes to confirmed bookings may be subject to administration fees. 
                  While we make every effort to operate tours as advertised, we reserve 
                  the right to modify itineraries due to circumstances beyond our control.
                </p>
                <p className="text-lg text-gray-700">
                  Force majeure events including but not limited to natural disasters, 
                  political unrest, or health emergencies may result in itinerary changes 
                  or cancellations without penalty.
                </p>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Responsibilities</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Top Tanzania Safaris acts as an agent for various service providers 
                  including accommodation, transportation, and activity operators. 
                  We are not liable for any loss, damage, or injury resulting from 
                  the acts or omissions of these third-party providers.
                </p>
                <p className="text-lg text-gray-700">
                  Clients are responsible for ensuring they have valid travel documents, 
                  appropriate insurance coverage, and meet all health requirements for 
                  travel to Tanzania.
                </p>
              </div>
            </div>

            {/* Insurance */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Insurance</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Comprehensive travel insurance is mandatory for all clients. 
                  Insurance must cover medical expenses, personal accident, 
                  emergency evacuation, trip cancellation, and loss of personal effects.
                </p>
                <p className="text-lg text-gray-700">
                  Clients must provide proof of insurance coverage before departure.
                </p>
              </div>
            </div>

            {/* Health & Safety */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Health & Safety</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Clients must follow all safety instructions provided by guides 
                  and tour operators. Failure to do so may result in removal from 
                  the tour without refund.
                </p>
                <p className="text-lg text-gray-700">
                  We recommend consulting with a travel health specialist before 
                  departure and taking appropriate malaria prophylaxis.
                </p>
              </div>
            </div>

            {/* Dispute Resolution */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Dispute Resolution</h2>
              <div className="space-y-4">
                <p className="text-lg text-gray-700">
                  Any disputes arising from our services will be governed by 
                  Tanzanian law and subject to the exclusive jurisdiction of 
                  Tanzanian courts.
                </p>
                <p className="text-lg text-gray-700">
                  We encourage clients to raise any concerns immediately with 
                  their guide or our office to allow for prompt resolution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Questions?</h2>
          <p className="text-lg text-gray-700 mb-6">
            Contact us for clarification on any of our terms and conditions
          </p>
          <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
