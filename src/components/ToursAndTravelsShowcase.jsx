import React, { useState } from 'react';

const travelPackages = [
  {
    id: 'p1',
    name: 'Gujarat Heritage Tour',
    category: 'Domestic',
    destinations: 'Dwarka, Somnath, Gir, Dhordo',
    duration: '4D / 3N',
    price: 'Rs 12,000 per person',
    groupSize: 'Min 4 people',
    inclusions: ['Hotel stay', 'Breakfast', 'AC bus', 'Local guide'],
    description: 'Temple and wildlife trip through Saurashtra and Kutch.'
  },
  {
    id: 'p2',
    name: 'Kashmir Valley Trip',
    category: 'Domestic',
    destinations: 'Srinagar, Gulmarg, Pahalgam',
    duration: '6D / 5N',
    price: 'Rs 22,500 per person',
    groupSize: 'Min 2 people',
    inclusions: ['Houseboat / hotel', 'Breakfast and dinner', 'Gulmarg gondola ticket', 'Taxi'],
    description: 'Snow, lakes and meadows with comfortable stays.'
  },
  {
    id: 'p3',
    name: 'Rajasthan Royal Tour',
    category: 'Domestic',
    destinations: 'Jaipur, Udaipur, Jodhpur',
    duration: '5D / 4N',
    price: 'Rs 16,000 per person',
    groupSize: 'Min 2 people',
    inclusions: ['Hotel stay', 'Breakfast', 'Private car', 'Fort entry tickets'],
    description: 'Palaces, forts and desert culture in one trip.'
  },
  {
    id: 'p4',
    name: 'Dubai City Tour',
    category: 'International',
    destinations: 'Dubai, UAE',
    duration: '5D / 4N',
    price: 'Rs 48,000 per person',
    groupSize: 'Min 2 people',
    inclusions: ['Hotel stay', 'Desert safari', 'City tour', 'Visa help'],
    description: 'Burj Khalifa, Dubai Mall and desert safari. Flights extra.'
  },
  {
    id: 'p5',
    name: 'Thailand Phuket Package',
    category: 'International',
    destinations: 'Phuket, Pattaya',
    duration: '6D / 5N',
    price: 'Rs 42,000 per person',
    groupSize: 'Min 2 people',
    inclusions: ['Hotel stay', 'Island tour', 'Airport transfer'],
    description: 'Beaches, island hopping and city shopping.'
  },
  {
    id: 'p6',
    name: 'Europe Grand Tour',
    category: 'International',
    destinations: 'Switzerland, Italy, France',
    duration: '10D / 9N',
    price: 'Rs 1,35,000 per person',
    groupSize: 'Min 2 people',
    inclusions: ['Hotels', 'Train passes', 'Guided tours', 'Schengen visa help'],
    description: 'Alps, Rome, Paris and more in one journey.'
  },
  {
    id: 'p7',
    name: 'Flight Ticket Booking',
    category: 'Services',
    destinations: 'Any destination',
    duration: '-',
    price: 'As per fare + Rs 300 service fee',
    groupSize: '-',
    inclusions: ['Domestic and international tickets', 'Seat selection', 'Refund help'],
    description: 'Best fare search and ticket booking.'
  },
  {
    id: 'p8',
    name: 'Hotel Booking',
    category: 'Services',
    destinations: 'Any city',
    duration: '-',
    price: 'As per hotel rate',
    groupSize: '-',
    inclusions: ['Hotel search', 'Best rate', 'Booking confirmation'],
    description: 'Budget to luxury hotels across India and abroad.'
  },
  {
    id: 'p9',
    name: 'Visa Assistance',
    category: 'Services',
    destinations: 'Dubai, Thailand, Schengen',
    duration: '-',
    price: 'Rs 2,500 + govt fee',
    groupSize: '-',
    inclusions: ['Document checklist', 'Form filling', 'Appointment help'],
    description: 'Visa documents checked and applied for you.'
  },
  {
    id: 'p10',
    name: 'Char Dham Yatra',
    category: 'Group',
    destinations: 'Yamunotri, Gangotri, Kedarnath, Badrinath',
    duration: '10D / 9N',
    price: 'Rs 28,000 per person',
    groupSize: 'Min 15 people',
    inclusions: ['Hotel stay', 'Veg meals', 'AC bus', 'Darshan help'],
    description: 'Pilgrimage group yatra for families and groups.'
  },
  {
    id: 'p11',
    name: 'Corporate Offsite Package',
    category: 'Group',
    destinations: 'Lonavala, Goa',
    duration: '3D / 2N',
    price: 'Rs 9,500 per person',
    groupSize: 'Min 20 people',
    inclusions: ['Resort stay', 'Meeting hall', 'Team activities', 'Meals'],
    description: 'Team outing and offsite for companies.'
  },
  {
    id: 'p12',
    name: 'Maldives Honeymoon',
    category: 'Honeymoon & Family',
    destinations: 'Maldives',
    duration: '5D / 4N',
    price: 'Rs 95,000 per couple',
    groupSize: 'Couple',
    inclusions: ['Water villa stay', 'Breakfast', 'Candle dinner', 'Speedboat transfer'],
    description: 'Romantic stay with private beach and sunset dinner.'
  },
  {
    id: 'p13',
    name: 'Goa Family Trip',
    category: 'Honeymoon & Family',
    destinations: 'North Goa, South Goa',
    duration: '4D / 3N',
    price: 'Rs 18,000 per person',
    groupSize: 'Family',
    inclusions: ['Hotel stay', 'Breakfast', 'Sightseeing taxi', 'Water park ticket'],
    description: 'Beaches, forts and family activities.'
  }
];

const categories = [...new Set(travelPackages.map((travelPackage) => travelPackage.category))];

export default function ToursAndTravelsShowcase({ onOpenContact }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const visiblePackages = selectedCategory === 'All'
    ? travelPackages
    : travelPackages.filter((travelPackage) => travelPackage.category === selectedCategory);

  return (
    <section className="w-full text-left" aria-labelledby="travel-packages-heading">
      <div className="mb-8 sm:mb-10">
        <h2
          id="travel-packages-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082B59] tracking-tight"
        >
          Packages and services
        </h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-6" aria-label="Filter packages by category">
        {['All', ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              selectedCategory === category
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visiblePackages.map((travelPackage) => (
          <article
            key={travelPackage.id}
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold leading-snug text-[#082B59]">
                {travelPackage.name}
              </h3>
              <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                {travelPackage.category}
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              {travelPackage.description}
            </p>

            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-y border-slate-100 py-4 text-sm">
              <dt className="font-medium text-slate-500">Location / destinations</dt>
              <dd className="text-slate-700">{travelPackage.destinations}</dd>
              <dt className="font-medium text-slate-500">Duration</dt>
              <dd className="text-slate-700">{travelPackage.duration}</dd>
              <dt className="font-medium text-slate-500">Group size</dt>
              <dd className="text-slate-700">{travelPackage.groupSize}</dd>
            </dl>

            <div className="mt-4">
              <p className="font-bold text-teal-800">{travelPackage.price}</p>
              <h4 className="mt-4 text-sm font-semibold text-[#082B59]">Inclusions</h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
                {travelPackage.inclusions.map((inclusion) => (
                  <li key={inclusion}>{inclusion}</li>
                ))}
              </ul>
            </div>

            {onOpenContact && (
              <button
                type="button"
                onClick={() =>
                  onOpenContact({
                    service: 'AI Workflow Automation',
                    message: `Hello, I would like to enquire about the ${travelPackage.name} (${travelPackage.destinations}, ${travelPackage.duration}).`
                  })
                }
                className="mt-5 w-full rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-700 hover:text-white cursor-pointer"
              >
                Enquire
              </button>
            )}
          </article>
        ))}
      </div>
    </section>


);
}
