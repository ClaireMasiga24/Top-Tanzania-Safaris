'use client';

import { useState } from "react";
import Hero from "./components/Hero";

export default function Home() {
  const [showAllPackages, setShowAllPackages] = useState(false);

  const safariPackages = [
    {
      id: 1,
      title: "Serengeti Migration Safari",
      description:
        "Witness the Great Migration in Tanzania's Serengeti National Park. Experience the breathtaking spectacle of millions of wildebeest and zebras crossing the plains.",
    },
    {
      id: 2,
      title: "Ngorongoro Crater Luxury Safari",
      description:
        "Explore the world's largest intact volcanic caldera. This luxury eco-safari offers unparalleled wildlife viewing in a unique geological wonder.",
    },
    {
      id: 3,
      title: "Kilimanjaro & Safari Combo",
      description:
        "Combine the adventure of climbing Mount Kilimanjaro with a classic Tanzanian safari. Experience Africa's highest peak and its incredible wildlife.",
    },
    {
      id: 4,
      title: "Tarangire & Lake Manyara Safari",
      description:
        "Discover Tanzania's elephant paradise in Tarangire and the tree-climbing lions of Lake Manyara. A perfect mid-range safari experience.",
    },
    {
      id: 5,
      title: "Zanzibar Beach & Safari",
      description:
        "Combine an authentic Tanzanian safari with relaxation on the pristine beaches of Zanzibar. The ultimate East African experience.",
    },
    {
      id: 6,
      title: "Family Safari Adventure",
      description:
        "A family-friendly sustainable safari designed for all ages. Educational wildlife experiences and comfortable accommodations for the whole family.",
    },
    {
      id: 7,
      title: "Photography Safari",
      description:
        "Led by professional wildlife photographers, capture Tanzania's most iconic wildlife and landscapes with expert guidance.",
    },
    {
      id: 8,
      title: "Luxury Private Safari",
      description:
        "Exclusive private safari experience with personalized itineraries, luxury accommodations, and dedicated guides for the ultimate Tanzanian adventure.",
    },
    {
      id: 9,
      title: "Cultural & Wildlife Safari",
      description:
        "Immerse yourself in Tanzanian culture while experiencing incredible wildlife. Visit Maasai villages and traditional markets alongside safari game drives.",
    },
  ];

  const displayedPackages = showAllPackages
    ? safariPackages
    : safariPackages.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Tagline Section */}
      <section className="bg-white py-8">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Top Tanzania Safaris
          </h2>
          <p className="text-xl text-gray-600">
            Luxurious, Immersive, Purpose-Driven Journeys in Tanzania
          </p>
        </div>
      </section>

      {/* Company Description Section */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 mb-4">
              Top Tanzania Safaris is a premier eco-luxury tour operator crafting 
              tailor-made wildlife adventures across Tanzania's most iconic destinations, 
              with seamless extensions to Zanzibar and neighboring East African countries.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Our journeys go beyond travel — they create lasting memories, 
              genuine connections, and a positive impact on both people and nature.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Led by expert local guides, each safari blends comfort with purpose, 
              featuring carefully chosen eco-lodges and opportunities to support 
              conservation and community initiatives throughout Tanzania.
            </p>
            <p className="text-lg text-gray-700 font-semibold italic mb-8">
              With Top Tanzania Safaris, you don't just visit Tanzania — you experience it.
            </p>

            <div className="text-center">
              <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-[#EFE7D9] font-bold py-3 px-6 rounded-lg text-base transition-colors duration-300 transform hover:scale-105">
                SEE OUR SAFARI COLLECTION
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Safari Section */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            WHY SAFARI WITH TOP TANZANIA SAFARIS?
          </h2>
        </div>
      </section>

      {/* Four Columns */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Local Expertise",
              desc: "We're a team of eco-conscious local Tanzania safari experts with extensive knowledge of East African safari attractions and facilities.",
            },
            {
              title: "Intimate Experiences",
              desc: "With our expertise, we guide our guests into finding that sustainable and intimate connection with Tanzania's safari destinations.",
            },
            {
              title: "Authentically Wild",
              desc: "Our trips allow guests to immerse themselves in authentic Tanzanian culture, wildlife, and scenery that leaves a mark on their senses.",
            },
            {
              title: "Value for Money",
              desc: "Our quotes have no hidden costs, we do not cut corners. We tailor-make your trip to your style & budget without compromising on value.",
            },
          ].map((col, i) => (
            <div key={i} className="text-center">
              <div className="mb-4 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Image Placeholder {i + 1}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {col.title}
              </h3>
              <p className="text-gray-600">{col.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Find More Reasons Button */}
      <section className="bg-white py-8 text-center">
        <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-[#EFE7D9] font-bold py-3 px-6 rounded-lg text-base transition-colors duration-300 transform hover:scale-105">
          Find more reasons to trust us
        </button>
      </section>

      {/* Book Your Safari Section */}
      <section className="bg-gray-50 py-12 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Book your safari in 4 simple steps.
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Because you're not just anyone, you can explore your uniqueness by
            tailoring your Tanzania safari dream with an expert local safari
            consultant in four simple steps.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
            >
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Card Image {pkg.id}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {pkg.title}
                </h3>
                <p className="text-gray-600">{pkg.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Packages Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAllPackages(!showAllPackages)}
            className="flex items-center justify-center gap-2 mx-auto text-[#6A8D3D] hover:text-[#1ABC9C] font-semibold text-lg transition-colors duration-300"
          >
            {showAllPackages ? (
              <>
                Show less
                <svg
                  className="w-5 h-5 transform rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </>
            ) : (
              <>
                Show more packages
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </>
            )}
          </button>
        </div>

        {/* Explore Safari Collection Button */}
        <div className="text-center mt-8">
          <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-[#EFE7D9] font-bold py-3 px-6 rounded-lg text-base transition-colors duration-300 transform hover:scale-105">
            EXPLORE OUR SAFARI COLLECTION
          </button>
        </div>
      </section>

      {/* Special Interest Safaris Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Image - Replaced with Rwanda background */}
          <div className="mb-8">
            <img 
              src="/Images/rwanda-bg-one-1.jpg" 
              alt="Special Interest Safari Experience"
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>
          
          {/* Text Content */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Special Interest Safaris
            </h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto">
              Whether you're seeking memorable family vacations, intimate small-group safaris, 
              transformative solo adventures, captivating wildlife tours, or embarking 
              on your first-time Tanzania expedition, our selection boasts tailor-made specialty 
              journeys catering to every kind of traveler.
            </p>
          </div>
        </div>
      </section>

      {/* Four Cards Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "GREAT MIGRATION SAFARIS",
                description: "Witness one of nature's greatest spectacles as millions of wildebeest and zebras traverse the Serengeti plains in their annual migration.",
                image: "/images/great-migration.jpg"
              },
              {
                title: "BIG FIVE SAFARIS",
                description: "Experience the thrill of spotting Africa's Big Five - lion, leopard, elephant, buffalo, and rhino - in Tanzania's premier national parks.",
                image: "/images/big-five.jpg"
              },
              {
                title: "LUXURY TENTED SAFARIS",
                description: "Combine adventure with comfort in our luxury tented camps, offering authentic safari experiences with modern amenities and gourmet dining.",
                image: "/images/luxury-tented.jpg"
              },
              {
                title: "BEACH & SAFARI COMBOS",
                description: "The perfect blend of wildlife adventure and tropical relaxation - combine your safari with pristine Zanzibar beaches for the ultimate Tanzania experience.",
                image: "/images/beach-safari.jpg"
              }
            ].map((card, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Card Image {index + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-600">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Your Safari Type Button */}
      <section className="bg-white py-8 text-center">
        <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-[#EFE7D9] font-bold py-3 px-6 rounded-lg text-base transition-colors duration-300 transform hover:scale-105">
          Find out which type of safari suits you!
        </button>
      </section>

      {/* Responsible Travel Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative">
            {/* Image with overlay */}
            <div className="relative h-96 bg-gray-300 rounded-lg overflow-hidden">
              <img 
                src="/Images/mgahinga-uganda-1.jpg" 
                alt="Responsible Travel"
                className="w-full h-full object-cover"
              />
              {/* Text Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="text-center text-white max-w-4xl px-4">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Responsible Travel
                  </h2>
                  <p className="text-lg md:text-xl leading-relaxed mb-8">
                    You cannot get through a single day without having an impact on the world around you. 
                    What you do makes a difference, and you have to decide what kind of a difference you want to make. 
                    Our responsible travel policy allows guests to depart emotionally rich, more informed, 
                    more ecologically aware, and more appreciative of the natural resources, people and cultures.
                  </p>
                  <button className="bg-[#6A8D3D] hover:bg-[#1ABC9C] text-[#EFE7D9] font-bold py-3 px-6 rounded-lg text-base transition-colors duration-300 transform hover:scale-105">
                    Read our policy
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
