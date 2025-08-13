import React, { useState } from 'react';

// --- Helper Icon Components (self-contained SVGs) ---
const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055V13h9.945A9.005 9.005 0 0011 3.055z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9.004 9.004 0 009-9h-9v9z" />
  </svg>
);

const MapPinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const Wastereduce = () => {
  const [activeTab, setActiveTab] = useState('tracker');
  const [newAction, setNewAction] = useState('');
  const [pickupRequested, setPickupRequested] = useState(false);

  const handleLogAction = (e) => {
    e.preventDefault();
    if (newAction.trim()) {
      alert(`Action logged: "${newAction}"! You've earned 10 points.`);
      setNewAction(''); // Reset input field
    }
  };
  
  const handleRequestPickup = () => {
    setPickupRequested(true);
    setTimeout(() => setPickupRequested(false), 4000); // Message disappears after 4 seconds
  };

  const leaderboard = [
    { name: 'Prakash', points: 1250 },
    { name: 'ansh', points: 1100 },
    { name: 'arnav', points: 980 },
  ];

  const wasteItems = [
    { title: 'Organic Waste', desc: 'leftover food in canteen ', color: 'bg-green-100' },
    { title: 'Recyclables', desc: 'Paper,glass,plastic bottles,', color: 'bg-blue-100' },
    { title: 'Hazardous', desc: 'Bateries,paint,light bulbs.', color: 'bg-red-100' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 md:p-8 font-sans">
        
        <div className="flex border-b border-gray-200 mb-6">
          <TabButton
            title="Citizen Action Tracker"
            isActive={activeTab === 'tracker'}
            onClick={() => setActiveTab('tracker')}
          />
          <TabButton
            title="Waste Management Hub"
            isActive={activeTab === 'waste'}
            onClick={() => setActiveTab('waste')}
          />
        </div>

        <div>
          {activeTab === 'tracker' && (
            <div className="animate-fade-in">
              <Section title="Log a New Action">
                <form onSubmit={handleLogAction} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newAction}
                    onChange={(e) => setNewAction(e.target.value)}
                    placeholder="e.g., Used public transport today"
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                  />
                  <button type="submit" className="bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition-colors duration-300">
                    Log & Earn Points
                  </button>
                </form>
              </Section>

              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <Section title="Your Achievements">
                    <p className="text-gray-600 mb-4">Your Points: <span className="font-bold text-green-700 text-lg">420</span></p>
                    <div className="flex space-x-4">
                        eco commuter
                    </div>
                </Section>
                <Section title="Community Leaderboard">
                  <ul className="space-y-3">
                    {leaderboard.map((user, index) => (
                      <li key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-700">{index + 1}. {user.name}</span>
                        <div className="flex items-center">
                            <span className="font-bold text-gray-800">{user.points} pts</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Section>
              </div>
            </div>
          )}

          {/* Waste Management View */}
          {activeTab === 'waste' && (
            <div className="animate-fade-in">
              <Section title="Nearby Facilities Map">
                    <iframe
                    className="h-64 w-full bg-gray-100 rounded-lg flex items-center justify-center text-gray-400"
                    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d248879.0345619739!2d77.50715065132003!3d12.924751673074878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sgarbage%20dump%20near%20Nagasandra%2C%20Bengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1755079469580!5m2!1sen!2sus"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Nearby Facilities Map"
                />
                </Section>

              <Section title="Waste Segregation Guide" className="mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wasteItems.map(item => (
                    <div key={item.title} className={`p-4 rounded-lg border ${item.color}`}>
                      <h3 className="font-bold text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </Section>

               <Section title="Special Services" className="mt-8">
                {!pickupRequested ? (
                    <button onClick={handleRequestPickup} className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                      Request Bulk Waste Pickup
                    </button>
                ) : (
                    <p className="p-3 bg-green-100 text-green-800 rounded-lg animate-fade-in">
                      <LeafIcon />
                      Your request has been submitted! We will contact you shortly.
                    </p>
                )}
               </Section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Sub-components for cleaner structure ---

const TabButton = ({ title, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-3 text-sm md:text-base font-semibold transition-colors duration-300 focus:outline-none
      ${isActive
        ? 'border-b-2 border-green-600 text-green-700'
        : 'text-gray-500 hover:text-gray-800'
      }`}
  >
    {title}
  </button>
);

const Section = ({ title, children, className }) => (
  <div className={className}>
    <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
    {children}
  </div>
);

const Badge = ({ name }) => (
    <div className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full flex items-center">
      <TrophyIcon /> <span className="ml-1">{name}</span>
    </div>
);


export default Wastereduce;