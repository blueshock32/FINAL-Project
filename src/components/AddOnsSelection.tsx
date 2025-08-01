import React from 'react';
import './AddonSelection.css';
import speakersImg from '../assets/images2/speaker.jpg';
import micImg from '../assets/images2/microphone.webp';
import boardImg from '../assets/FinalProject-Images/board.jpg';
import projectorsImg from '../assets/images2/projector.jpg';
import signageImg from '../assets/images2/signage.jpg';

const ADDONS = [
  { key: 'projectors', name: 'Projectors', price: 200, desc: 'Display presentations.', img: projectorsImg },
  { key: 'speakers', name: 'Speakers', price: 35, desc: 'High-quality audio output.', img: speakersImg },
  { key: 'microphones', name: 'Microphones', price: 45, desc: 'For clear voice projection.', img: micImg },
  { key: 'whiteboards', name: 'Whiteboards', price: 80, desc: 'Writable boards for notes.', img: boardImg },
  { key: 'signage', name: 'Signage', price: 80, desc: 'Directional event signs.', img: signageImg },
];

interface AddOnsSelectionProps {
  quantities: { [key: string]: number };
  setQuantities: React.Dispatch<React.SetStateAction<{ [key: string]: number }>>;
}

const AddOnsSelection: React.FC<AddOnsSelectionProps> = ({ quantities, setQuantities }) => {
  const handleChange = (key: string, delta: number) => {
    setQuantities(q => ({
      ...q,
      [key]: Math.max(0, (q[key] || 0) + delta),
    }));
  };

  const total = ADDONS.reduce(
    (sum, addon) => sum + (quantities[addon.key] || 0) * addon.price,
    0
  );

  return (
    <section className="addons-section">
      <h2 className="addons-header">Add-ons Selection</h2>
      <div className="addons-list">
        {ADDONS.map(addon => (
          <div className="addon-card" key={addon.key}>
            <div className="addon-img-placeholder">
              <img src={addon.img} alt={addon.name} style={{ width: '100%', height: '90px', objectFit: 'cover', borderRadius: '7px' }} />
            </div>
            <div className="addon-info">
              <div className="addon-title">{addon.name}</div>
              <div className="addon-desc">{addon.desc}</div>
              <div className="addon-price">${addon.price}</div>
              <div className="addon-qty-controls">
                <button className="qty-btn" onClick={() => handleChange(addon.key, -1)}>-</button>
                <span className="addon-qty">{quantities[addon.key] || 0}</span>
                <button className="qty-btn" onClick={() => handleChange(addon.key, 1)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="addons-total">Total Cost: <span>${total}</span></div>
    </section>
  );
};

export default AddOnsSelection;
