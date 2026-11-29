import React from 'react';

const properties = [
  {
    id: 'flat',
    name: '2BHK Flat, Sunrise Residency',
    price: '38 lakh',
    area: '950 sq ft',
    location: 'Atladara',
    details: {
      address: 'Plot 14, Sunrise Residency, Atladara Main Road, Vadodara',
      area: '950 sq ft built-up',
      configuration: '2 BHK',
      floor: '3rd of 5 floors',
      facing: 'East',
      parking: '1 car',
      possession: 'Ready to move in',
      deal: 'For sale',
      price: 'Rs 38 lakh',
      rate: 'Rs 4,000 per sq ft',
      loan: 'Bank loan possible',
      documents: 'Title clear, NA sanctioned',
      note: 'Owner open to negotiation of about 1 lakh.'
    }
  },
  {
    id: 'flat2',
    name: '2BHK Flat, Green Avenue',
    price: '42 lakh',
    area: '1010 sq ft',
    location: 'Atladara',
    details: {
      address: 'B-204, Green Avenue, Atladara, Vadodara',
      area: '1010 sq ft built-up',
      configuration: '2 BHK',
      floor: '2nd of 4 floors',
      facing: 'North',
      parking: '1 car',
      possession: 'Ready to move in',
      deal: 'For sale',
      price: 'Rs 42 lakh',
      rate: 'Rs 4,158 per sq ft',
      loan: 'Bank loan possible',
      documents: 'Title clear, society NOC available',
      note: 'Lift and generator backup available.'
    }
  },
  {
    id: 'duplex',
    name: 'Duplex Villa, Shanti Park',
    price: '65 lakh',
    area: '1800 sq ft',
    location: 'Chhani',
    details: {
      address: 'Shanti Park Society, Chhani Road, Chhani, Vadodara',
      area: '1800 sq ft built-up',
      configuration: '3 BHK duplex',
      floor: 'Ground + first floor',
      facing: 'West',
      parking: '2 cars',
      possession: '3 months',
      deal: 'For sale',
      price: 'Rs 65 lakh',
      rate: 'Rs 3,611 per sq ft',
      loan: 'Bank loan possible, approved client available',
      documents: 'Title clear, registry ready',
      note: 'Terrace and garden space included.'
    }
  },
  {
    id: 'house',
    name: 'Independent House, Ajwa Road',
    price: '46 lakh',
    area: '1400 sq ft',
    location: 'Ajwa',
    details: {
      address: 'Survey 88, Ajwa Road, near Ajwa Crossing, Vadodara',
      area: '1400 sq ft built-up on 1200 sq ft plot',
      configuration: '3 BHK independent house',
      floor: 'Ground floor, independent',
      facing: 'South',
      parking: '2 cars',
      possession: 'Ready to move in',
      deal: 'For sale',
      price: 'Rs 46 lakh',
      rate: 'Rs 3,286 per sq ft',
      loan: 'Bank loan possible',
      documents: 'Title clear, gram panchayat tax paid',
      note: 'Good road access and water connection.'
    }
  },
  {
    id: 'house2',
    name: '3BHK House, Kalaghoda Society',
    price: '52 lakh',
    area: '1600 sq ft',
    location: 'Ajwa',
    details: {
      address: 'Kalaghoda Society, Ajwa, Vadodara',
      area: '1600 sq ft built-up',
      configuration: '3 BHK',
      floor: 'Ground + first floor',
      facing: 'East',
      parking: '1 car',
      possession: '2 months',
      deal: 'For sale',
      price: 'Rs 52 lakh',
      rate: 'Rs 3,250 per sq ft',
      loan: 'Bank loan possible',
      documents: 'Title clear, society NOC pending',
      note: 'Park facing, quiet area.'
    }
  },
  {
    id: 'land',
    name: 'Farming Land, Waghodia Taluka',
    price: 'Rs 28 lakh',
    area: '1 acre',
    location: 'Waghodia',
    details: {
      address: 'Survey 212, Waghodia Taluka, Vadodara',
      area: '1 acre (43,560 sq ft)',
      configuration: 'Farming land',
      floor: 'Not applicable',
      facing: 'Road facing',
      parking: 'Open space',
      possession: 'Immediate',
      deal: 'For sale',
      price: 'Rs 28 lakh',
      rate: 'About Rs 64 per sq ft',
      loan: 'Agriculture land loan, check with bank',
      documents: '7/12 and 8A extract available',
      note: 'Irrigation water source nearby.'
    }
  },
  {
    id: 'nal',
    name: 'N/A Plot, Atladara Main Road',
    price: 'Rs 18 lakh',
    area: '1200 sq yd',
    location: 'Atladara',
    details: {
      address: 'Plot 7, Atladara Main Road, Vadodara',
      area: '1200 sq yd (about 1000 sq m)',
      configuration: 'N/A plot',
      floor: 'Not applicable',
      facing: 'Main road facing',
      parking: 'Open space',
      possession: 'Immediate',
      deal: 'For sale',
      price: 'Rs 18 lakh',
      rate: 'Rs 1,500 per sq yd',
      loan: 'Plot loan possible',
      documents: 'Title clear, N/A order available',
      note: 'Ready for construction.'
    }
  }
];

const enquiries = [
  {
    name: 'Ramesh Shah',
    phone: '+91 98XXX 00001',
    email: 'ramesh.s@example.com',
    source: 'Website enquiry form',
    wants: '2BHK Flat',
    configuration: '2 BHK',
    location: 'Atladara',
    budget: '35 - 40 lakh',
    family: '4 members',
    timeline: 'Within 1 month',
    visit: 'Sunday 11 AM, site visit requested',
    serious: true,
    matchedProperties: ['flat', 'flat2'],
    note: 'Wants site visit this Sunday',
    chat: [
      ['in', 'Hello, I want a 2BHK flat in Atladara'],
      ['out', 'Sure! Budget and timeline please?'],
      ['in', '35 to 40 lakh, need within 1 month. Can I visit this Sunday?'],
      ['out', 'Yes, I have noted a Sunday 11 AM visit request for you.']
    ]
  },
  {
    name: 'Priya Desai',
    phone: '+91 97XXX 00002',
    email: 'priya.d@example.com',
    source: 'WhatsApp',
    wants: 'Farming Land',
    configuration: '-',
    location: 'Waghodia',
    budget: 'Not stated',
    family: '-',
    timeline: 'Just checking prices',
    visit: 'None',
    serious: false,
    matchedProperties: [],
    note: 'Browsing only',
    chat: [
      ['in', 'Land rate in Waghodia?'],
      ['out', 'Happy to help. What area size are you thinking of?'],
      ['in', 'Just checking for now']
    ]
  },
  {
    name: 'Kiran Patel',
    phone: '+91 96XXX 00003',
    email: 'kiran.p@example.com',
    source: 'Google Ads',
    wants: 'Duplex',
    configuration: '3 BHK',
    location: 'Chhani',
    budget: '60 - 70 lakh',
    family: '5 members',
    timeline: 'Within 2 months',
    visit: 'Saturday 4 PM, confirmed',
    serious: true,
    matchedProperties: ['duplex'],
    note: 'Loan approved, visit confirmed',
    chat: [
      ['in', 'I need a duplex near Chhani, 3 BHK'],
      ['out', 'Got it. What is your budget range?'],
      ['in', '60 to 70 lakh. Loan approved already'],
      ['out', 'Great. Visit booked for Saturday 4 PM. Broker will call you.']
    ]
  },
  {
    name: 'Anita Joshi',
    phone: '+91 95XXX 00004',
    email: 'anita.j@example.com',
    source: 'Website enquiry form',
    wants: 'House',
    configuration: '3 BHK',
    location: 'Ajwa',
    budget: '45 - 50 lakh',
    family: '4 members',
    timeline: 'Within 3 months',
    visit: 'Requested, date not fixed',
    serious: true,
    matchedProperties: ['house', 'house2'],
    note: 'Needs loan help',
    chat: [
      ['in', 'Looking for independent house in Ajwa side'],
      ['out', 'Noted. What is your budget?'],
      ['in', '45 to 50 lakh. Need loan help too'],
      ['out', 'Our team will help with bank loan options.']
    ]
  },
  {
    name: 'Mehul Trivedi',
    phone: '+91 94XXX 00005',
    email: 'mehul.t@example.com',
    source: 'WhatsApp',
    wants: 'N/A Land',
    configuration: '-',
    location: 'Atladara',
    budget: 'Not stated',
    family: '-',
    timeline: 'Unknown',
    visit: 'None',
    serious: false,
    matchedProperties: [],
    note: 'Sent one message, no reply',
    chat: [['in', 'Any plot available?']]
  }
];

const propertyDetails = [
  ['Address', 'address'],
  ['Area', 'area'],
  ['Configuration', 'configuration'],
  ['Floor', 'floor'],
  ['Facing', 'facing'],
  ['Parking', 'parking'],
  ['Rate', 'rate'],
  ['Possession', 'possession'],
  ['Loan', 'loan'],
  ['Documents', 'documents'],
  ['Location', 'location'],
  ['Note', 'note']
];

function PropertyCard({ property }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold leading-snug text-[#082B59]">{property.name}</h3>
      <p className="mt-2 text-sm text-slate-600">
        {property.price} | {property.area}
      </p>
      <p className="text-sm text-slate-600">{property.location}</p>
      <details className="mt-4 border-t border-slate-100 pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#0866E8]">
          Property details
        </summary>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
          {propertyDetails.map(([label, key]) => (
            <React.Fragment key={key}>
              <dt className="font-medium text-slate-500">{label}</dt>
              <dd className="text-slate-700">
                {key === 'location' ? property.location : property.details[key]}
              </dd>
            </React.Fragment>
          ))}
          <dt className="font-medium text-slate-500">Deal</dt>
          <dd className="text-slate-700">{property.details.deal}</dd>
          <dt className="font-medium text-slate-500">Price</dt>
          <dd className="text-slate-700">{property.details.price}</dd>
        </dl>
      </details>
    </article>
  );
}

function EnquiryCard({ enquiry }) {
  const matchedProperties = enquiry.matchedProperties
    .map((id) => properties.find((property) => property.id === id))
    .filter(Boolean);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#082B59]">{enquiry.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{enquiry.source}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
          enquiry.serious ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
        }`}>
          {enquiry.serious ? 'Serious buyer' : 'Not serious yet'}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
        <dt className="font-medium text-slate-500">Phone</dt>
        <dd className="text-slate-700">{enquiry.phone}</dd>
        <dt className="font-medium text-slate-500">Email</dt>
        <dd className="break-all text-slate-700">{enquiry.email}</dd>
        <dt className="font-medium text-slate-500">Wants</dt>
        <dd className="text-slate-700">{enquiry.wants} ({enquiry.configuration})</dd>
        <dt className="font-medium text-slate-500">Location</dt>
        <dd className="text-slate-700">{enquiry.location}</dd>
        <dt className="font-medium text-slate-500">Budget</dt>
        <dd className="text-slate-700">{enquiry.budget}</dd>
        <dt className="font-medium text-slate-500">Family</dt>
        <dd className="text-slate-700">{enquiry.family}</dd>
        <dt className="font-medium text-slate-500">Timeline</dt>
        <dd className="text-slate-700">{enquiry.timeline}</dd>
        <dt className="font-medium text-slate-500">Visit</dt>
        <dd className="text-slate-700">{enquiry.visit}</dd>
        <dt className="font-medium text-slate-500">Note</dt>
        <dd className="text-slate-700">{enquiry.note}</dd>
      </dl>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <h4 className="text-sm font-semibold text-[#082B59]">Matched properties</h4>
        {matchedProperties.length ? (
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
            {matchedProperties.map((property) => <li key={property.id}>{property.name}</li>)}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-600">
            No matching property right now. Client added to nurture list.
          </p>
        )}
      </div>

      <details className="mt-4 border-t border-slate-100 pt-4">
        <summary className="cursor-pointer text-sm font-semibold text-[#0866E8]">
          Conversation
        </summary>
        <div className="mt-3 space-y-2">
          {enquiry.chat.map(([who, text], index) => (
            <div
              key={`${enquiry.name}-${index}`}
              className={`max-w-[90%] rounded-xl px-3 py-2 text-sm ${
                who === 'in'
                  ? 'bg-slate-100 text-slate-700'
                  : 'ml-auto bg-blue-50 text-[#082B59]'
              }`}
            >
              <p className="mb-1 text-xs font-semibold text-slate-500">
                {who === 'in' ? enquiry.name : 'Agent (AI)'}
              </p>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

export default function RealEstateShowcase() {
  return (
    <section className="w-full text-left" aria-labelledby="real-estate-heading">
      <div className="mb-8 sm:mb-10">
        <h2
          id="real-estate-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#082B59] tracking-tight"
        >
          D&amp;J Real Estate Hub - AI Lead Agent
        </h2>
      </div>

      <section aria-labelledby="real-estate-properties-heading">
        <h3 id="real-estate-properties-heading" className="mb-5 text-xl font-bold text-[#082B59]">
          Properties
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
        </div>
      </section>

      <section className="mt-10 sm:mt-14" aria-labelledby="real-estate-enquiries-heading">
        <h3 id="real-estate-enquiries-heading" className="mb-5 text-xl font-bold text-[#082B59]">
          Client enquiry and profile
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {enquiries.map((enquiry) => <EnquiryCard key={enquiry.name} enquiry={enquiry} />)}
        </div>
      </section>
    </section>
  );
}
