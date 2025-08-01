import React from 'react';
import './SummaryPopup.css';

interface SelectionItem {
  type: string;
  name: string;
  unitCost: number;
  quantity: number;
  subtotal: number;
}

interface SummaryPopupProps {
  open: boolean;
  onClose: () => void;
  selections: SelectionItem[];
}

const SummaryPopup: React.FC<SummaryPopupProps> = ({ open, onClose, selections }) => {
  if (!open) return null;
  const total = selections.reduce((sum, item) => sum + item.subtotal, 0);

  return (
    <div className="summary-overlay">
      <div className="summary-modal">
        <button className="summary-close-btn" onClick={onClose}>Close</button>
        <div className="summary-total-section">
          <div className="summary-total-label">TOTAL COST FOR THE EVENT</div>
          <div className="summary-total-value">${total}</div>
        </div>
        <div className="summary-table-wrapper">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit Cost</th>
                <th>Quantity</th>
                <th>Total Cost</th>
              </tr>
            </thead>
            <tbody>
              {selections.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>${item.unitCost}</td>
                  <td>{item.quantity}</td>
                  <td>${item.subtotal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ✅ OKAY BUTTON HERE */}
        <button className="summary-okay-btn" onClick={onClose}>Okay</button>
      </div>
    </div>
  );
};

export default SummaryPopup;
