import React from 'react';
import './VenueRoomSelection.css';
import auditoriumHallImg from '../assets/images2/Auditorium.jpg';
import conferenceRoomImg from '../assets/images2/Conference room.webp';
import presentationRoomImg from '../assets/images2/presentation.jpg';
import largeMeetingRoomImg from '../assets/images2/large.avif';
import smallMeetingRoomImg from '../assets/images2/small.jpg';

const ROOMS = [
  { key: 'conference', name: 'Conference Room', capacity: 15, price: 1500, desc: 'Ideal for small meetings.', img: conferenceRoomImg },
  { key: 'auditorium', name: 'Auditorium Hall', capacity: 200, price: 5500, desc: 'Hall for large events.', img: auditoriumHallImg },
  { key: 'presentation', name: 'Presentation Room', capacity: 50, price: 3500, desc: 'Perfect for presentations.', img: presentationRoomImg },
  { key: 'large', name: 'Large Meeting Room', capacity: 10, price: 1000, desc: 'For medium-sized groups.', img: largeMeetingRoomImg },
  { key: 'small', name: 'Small Meeting Room', capacity: 5, price: 800, desc: 'Cozy space for small teams.', img: smallMeetingRoomImg },
];

interface VenueRoomSelectionProps {
  quantities: { [key: string]: number };
  setQuantities: React.Dispatch<React.SetStateAction<{ [key: string]: number }>>;
}

const VenueRoomSelection: React.FC<VenueRoomSelectionProps> = ({ quantities, setQuantities }) => {
  const handleChange = (key: string, delta: number) => {
    setQuantities(q => ({
      ...q,
      [key]: Math.max(0, (q[key] || 0) + delta),
    }));
  };

  const total = ROOMS.reduce(
    (sum, room) => sum + (quantities[room.key] || 0) * room.price,
    0
  );

  return (
    <section className="venue-section">
      <h2 className="venue-header">Venue Room Selection</h2>
      <div className="venue-rooms">
        {ROOMS.map(room => (
          <div className="venue-room-card" key={room.key}>
            <div className="room-img-placeholder">
              <img src={room.img} alt={room.name} style={{ width: '100%', height: '90px', objectFit: 'cover', borderRadius: '7px' }} />
            </div>
            <div className="room-info">
              <div className="room-title">{room.name}</div>
              <span className="room-capacity">Capacity: {room.capacity}</span>
              <div className="room-desc">{room.desc}</div>
              <div className="room-price">${room.price}</div>
              <div className="room-qty-controls">
                <button className="qty-btn" onClick={() => handleChange(room.key, -1)}>-</button>
                <span className="room-qty">{quantities[room.key] || 0}</span>
                <button className="qty-btn" onClick={() => handleChange(room.key, 1)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="venue-total">Total Cost: <span>${total}</span></div>
    </section>
  );
};

export default VenueRoomSelection;
