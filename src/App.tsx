import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import VenueRoomSelection from './components/VenueRoomSelection';
import AddOnsSelection from './components/AddOnsSelection';
import Meals from './components/Meals';
import SummaryPopup from './components/SummaryPopup';

const ROOMS = [
  { key: 'conference', name: 'Conference Room', price: 1500 },
  { key: 'auditorium', name: 'Auditorium Hall', price: 5500 },
  { key: 'presentation', name: 'Presentation Room', price: 3500 },
  { key: 'large', name: 'Large Meeting Room', price: 1000 },
  { key: 'small', name: 'Small Meeting Room', price: 800 },
];
const ADDONS = [
  { key: 'speakers', name: 'Speakers', price: 35 },
  { key: 'microphones', name: 'Microphones', price: 45 },
  { key: 'whiteboards', name: 'Whiteboards', price: 80 },
  { key: 'projectors', name: 'Projectors', price: 200 },
  { key: 'signage', name: 'Signage', price: 80 },
];
const MEALS = [
  { key: 'breakfast', name: 'Breakfast', price: 50 },
  { key: 'lunch', name: 'Lunch', price: 60 },
  { key: 'hightea', name: 'High Tea', price: 25 },
  { key: 'dinner', name: 'Dinner', price: 70 },
];

const App: React.FC = () => {
  const [page, setPage] = useState<'landing' | 'product'>('landing');
  const [activeSection, setActiveSection] = useState<'venue' | 'addons' | 'meals'>('venue');
  const [showSummary, setShowSummary] = useState(false);

  // Move all selection state to App
  const [venueQuantities, setVenueQuantities] = useState<{ [key: string]: number }>({});
  const [addonQuantities, setAddonQuantities] = useState<{ [key: string]: number }>({});
  const [mealCounts, setMealCounts] = useState<{ [key: string]: number }>({});

  const handleShowDetails = () => setShowSummary(true);
  const handleNavigate = (section: 'venue' | 'addons' | 'meals') => setActiveSection(section);
  const handleCloseSummary = () => setShowSummary(false);

  // Prepare selections for summary
  const selections = [
    ...ROOMS.map(room => ({
      type: 'Venue',
      name: room.name,
      unitCost: room.price,
      quantity: venueQuantities[room.key] || 0,
      subtotal: (venueQuantities[room.key] || 0) * room.price,
    })).filter(item => item.quantity > 0),
    ...ADDONS.map(addon => ({
      type: 'Add-on',
      name: addon.name,
      unitCost: addon.price,
      quantity: addonQuantities[addon.key] || 0,
      subtotal: (addonQuantities[addon.key] || 0) * addon.price,
    })).filter(item => item.quantity > 0),
    ...MEALS.map(meal => ({
      type: 'Meal',
      name: meal.name,
      unitCost: meal.price,
      quantity: mealCounts[meal.key] || 0,
      subtotal: (mealCounts[meal.key] || 0) * meal.price,
    })).filter(item => item.quantity > 0),
  ];

  return (
    <div className={page === 'landing' ? 'landing-bg' : ''}>
      {page === 'landing' && (
        <LandingPage onGetStarted={() => setPage('product')} />
      )}
      {page === 'product' && (
        <div>
          <Navbar
            onShowDetails={handleShowDetails}
            onNavigate={handleNavigate}
            activeSection={activeSection}
          />
          {showSummary && (
            <SummaryPopup
              open={showSummary}
              onClose={handleCloseSummary}
              selections={selections}
            />
          )}
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            {activeSection === 'venue' && (
              <VenueRoomSelection
                quantities={venueQuantities}
                setQuantities={setVenueQuantities}
              />
            )}
            {activeSection === 'addons' && (
              <AddOnsSelection
                quantities={addonQuantities}
                setQuantities={setAddonQuantities}
              />
            )}
            {activeSection === 'meals' && (
              <Meals
                counts={mealCounts}
                setCounts={setMealCounts}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
