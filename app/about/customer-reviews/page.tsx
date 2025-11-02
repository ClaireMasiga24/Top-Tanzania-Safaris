export default function CustomerReviews() {
  const reviews = [
    {
      name: "Sarah & James Wilson",
      location: "London, UK",
      rating: 5,
      review: "Our 10-day safari with Top Tanzania Safaris was absolutely incredible. The attention to detail, knowledgeable guides, and stunning accommodations made this the trip of a lifetime. We saw the Big Five and witnessed the Great Migration - truly unforgettable!",
      date: "November 2024"
    },
    {
      name: "Michael Rodriguez",
      location: "California, USA",
      rating: 5,
      review: "As a solo traveler, I was initially hesitant, but the team made me feel completely safe and welcome. My guide's wildlife knowledge was exceptional, and the cultural experiences added so much depth to the journey. Highly recommended!",
      date: "October 2024"
    },
    {
      name: "The Chen Family",
      location: "Singapore",
      rating: 5,
      review: "Traveling with our two children (ages 8 and 12) was seamless thanks to Top Tanzania Safaris. They tailored activities that engaged the whole family, and the accommodations were perfect for our needs. The kids are still talking about the lions!",
      date: "September 2024"
    },
    {
      name: "Emma Thompson",
      location: "Sydney, Australia",
      rating: 5,
      review: "The photography safari exceeded all expectations. Our guide was not only knowledgeable about wildlife but also an excellent photographer who helped us capture stunning shots. The early morning game drives were magical.",
      date: "August 2024"
    },
    {
      name: "David & Maria Santos",
      location: "Lisbon, Portugal",
      rating: 5,
      review: "From the initial planning to the final goodbye, everything was perfectly organized. The combination of Serengeti and Zanzibar was brilliant - adventure and relaxation in one amazing trip. We'll be back!",
      date: "July 2024"
    },
    {
      name: "Robert Johnson",
      location: "Toronto, Canada",
      rating: 5,
      review: "As a first-time safari-goer, I couldn't have asked for a better experience. The team patiently answered all my questions and created an itinerary that perfectly matched my interests. The luxury tented camps were a highlight!",
      date: "June 2024"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Customer Reviews</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Hear from our valued guests about their unforgettable Tanzanian safari experiences
          </p>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Overall Rating</h2>
            <div className="flex justify-center items-center mb-4">
              {renderStars(5)}
              <span className="ml-2 text-2xl font-bold text-gray-800">5.0</span>
            </div>
            <p className="text-lg text-gray-700">
              Based on 150+ reviews from satisfied travelers worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">What Our Guests Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  {renderStars(review.rating)}
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.review}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-800">{review.name}</p>
                  <p className="text-sm text-gray-600">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Create Your Own Amazing Story?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our community of satisfied travelers and experience the magic of Tanzania
          </p>
          <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-300">
            Start Planning Your Safari
          </button>
        </div>
      </section>
    </div>
  );
}
