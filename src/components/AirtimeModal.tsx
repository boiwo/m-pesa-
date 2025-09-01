import React, { useState } from 'react';
import { ServiceModal } from './ServiceModal';

interface AirtimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (phone: string, amount: number) => void;
  userPhone: string;
}

export const AirtimeModal: React.FC<AirtimeModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  userPhone
}) => {
  const [phone, setPhone] = useState(userPhone);
  const [amount, setAmount] = useState('');

  const quickAmounts = [50, 100, 200, 500, 1000];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && amount) {
      onSubmit(phone, parseFloat(amount));
      setAmount('');
    }
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  return (
    <ServiceModal isOpen={isOpen} onClose={onClose} title="Buy Airtime" onSubmit={() => {}}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="254712345678"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Amount (KES)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xl font-semibold"
            required
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Quick amounts:</p>
          <div className="grid grid-cols-3 gap-2">
            {quickAmounts.map(value => (
              <button
                key={value}
                type="button"
                onClick={() => handleQuickAmount(value)}
                className="py-2 px-3 border border-gray-300 rounded-lg text-sm font-medium hover:bg-green-50 hover:border-green-500 transition-colors"
              >
                KES {value}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Buy Airtime
        </button>
      </form>
    </ServiceModal>
  );
};