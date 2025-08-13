import React, { useState, useMemo } from 'react';
import river from "../assets/riverclean.jpg"
import road from "../assets/road.jpg"
import solar from "../assets/solar.jpeg"
import ecopac from "../assets/ecopack.jpeg"
import susfs from "../assets/susfashio.jpeg"
import zerowa from "../assets/zerowaste.jpeg"
const sdg11EventsData = [
  {
    id: 'evt1',
    title: 'Clean the river ,',
    description: 'Join us to help us to clean the river on 17th August 2025 , register now to get further details .',
    imageUrl: river,
  },
  {
    id: 'evt2',
    title: 'Worskshop on Roas Saftey ',
    description: 'Learn about Road Saftey , on 18Th August 2025 , Register to get further deatils ',
    imageUrl: road,
  },
];

const businessData = [
    { id: 'biz1', name: 'Green Essence Organics', category: 'Organic Food', description: 'Certified organic fruits, vegetables, and groceries sourced directly from local farms.', rating: 4.8, reviews: 125, address: 'Indiranagar, Bengaluru', imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop' },
    { id: 'biz2', name: 'Re-Wear Collective', category: 'Sustainable Fashion', description: 'A curated thrift store offering high-quality, pre-loved clothing to promote a circular fashion economy.', rating: 4.5, reviews: 88, address: 'Koramangala, Bengaluru', imageUrl: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1770&auto=format&fit=crop' },
    { id: 'biz3', name: 'Surya Solar Solutions', category: 'Renewable Energy', description: 'Providing rooftop solar panel installation and maintenance for homes and businesses across the city.', rating: 4.9, reviews: 76, address: 'Peenya, Bengaluru', imageUrl: solar},
    { id: 'biz4', name: 'The Bare Necessity', category: 'Zero-waste Store', description: 'A store for zero-waste living, offering package-free groceries, personal care, and household essentials.', rating: 4.7, reviews: 150, address: 'J. P. Nagar, Bengaluru', imageUrl: zerowa },
    { id: 'biz5', name: 'EcoPack Innovations', category: 'Eco-friendly Packaging', description: 'Supplying businesses with biodegradable and compostable packaging solutions made from plant-based materials.', rating: 4.6, reviews: 45, address: 'Bommasandra, Bengaluru', imageUrl: ecopac },
    { id: 'biz6', name: 'Vastra - Fabric of Change', category: 'Sustainable Fashion', description: 'Handcrafted apparel made from organic cotton and natural dyes, supporting local artisans.', rating: 4.8, reviews: 95, address: 'Commercial Street, Bengaluru', imageUrl: susfs }
];
const categories = ['All', ...new Set(businessData.map(b => b.category))];



const StarRating = ({ rating }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, index) => {
      const value = index + 1;
      return (
        <svg key={index} className={`w-4 h-4 ${rating >= value ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    })}
  </div>
);

const RegistrationModal = ({ event, onClose, onRegister }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email) onRegister({ name, email });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold mb-2 text-slate-800">Register for Initiative</h2>
        <p className="text-blue-600 font-semibold mb-4">{event.title}</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-600 mb-1">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500" required />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500" required />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EventCard = ({ event, onRegisterClick }) => (
  <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-semibold text-slate-800 mb-2">{event.title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-4">{event.description}</p>
      <button onClick={() => onRegisterClick(event)} className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors">
        Register to Participate
      </button>
    </div>
  </div>
);

const BusinessCard = ({ business }) => (
  <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <img src={business.imageUrl} alt={business.name} className="w-full h-40 object-cover" />
    <div className="p-5">
      <p className="text-xs font-semibold text-green-600 mb-1">{business.category.toUpperCase()}</p>
      <h3 className="text-lg font-bold text-slate-800">{business.name}</h3>
      <p className="text-slate-500 text-sm mt-1 mb-3">{business.address}</p>
      <div className="flex items-center gap-2 mb-3">
        <StarRating rating={business.rating} />
        <span className="text-xs text-slate-500">({business.reviews} reviews)</span>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed">{business.description}</p>
    </div>
  </div>
);


// --- MAIN PAGE COMPONENT ---
export default function CommunityHubPage() {
  // State for Event Registration
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  // State for Business Directory
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Logic for Business Filtering
  const filteredBusinesses = useMemo(() => {
    return businessData
      .filter(b => selectedCategory === 'All' || b.category === selectedCategory)
      .filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, selectedCategory]);

  // Logic for Event Registration
  const handleRegisterSubmit = ({ name, email }) => {
    const existingRegistrations = JSON.parse(localStorage.getItem('sdg11Registrations')) || [];
    const newRegistration = { initiative: selectedEvent.title, registrantName: name, registrantEmail: email, registeredAt: new Date().toISOString() };
    localStorage.setItem('sdg11Registrations', JSON.stringify([...existingRegistrations, newRegistration]));
    alert(`Thank you for registering for the ${selectedEvent.title} initiative!`);
    setSelectedEvent(null);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto py-16 px-4">
        
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">Bengaluru Sustainable Hub</h1>
          <p className="text-slate-500 mt-3 text-lg">Engage in community initiatives and support local eco-friendly businesses.</p>
        </header>

        {/* --- SECTION 1: SDG 11 EVENTS --- */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-slate-800 border-b-2 border-slate-200 pb-4 mb-8">Community Initiatives (SDG 11)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sdg11EventsData.map(event => (
              <EventCard key={event.id} event={event} onRegisterClick={setSelectedEvent} />
            ))}
          </div>
        </section>

        {/* --- SECTION 2: ECO-FRIENDLY BUSINESS DIRECTORY --- */}
        <section>
          <h2 className="text-3xl font-bold text-slate-800 border-b-2 border-slate-200 pb-4 mb-8">Local Eco-Friendly Directory</h2>
          
          {/* Search and Filter Controls */}
          <div className="mb-8 p-4 bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="text" placeholder="Search by business name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="md:col-span-2 w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          
          {/* Business Grid */}
          {filteredBusinesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map(business => <BusinessCard key={business.id} business={business} />)}
            </div>
          ) : (
            <div className="text-center py-16"><p className="text-slate-500">No businesses found matching your criteria.</p></div>
          )}
        </section>
      </div>

      {/* Modal is here at the top level */}
      {selectedEvent && <RegistrationModal event={selectedEvent} onClose={() => setSelectedEvent(null)} onRegister={handleRegisterSubmit}/>}
    </div>
  );
}
