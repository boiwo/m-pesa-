import React, { useState } from 'react';
import { ServiceModal } from './ServiceModal';

interface PayBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (businessNumber: string, accountNumber: string, amount: number) => void;
}

export const PayBillModal: React.FC<PayBillModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [businessNumber, setBusinessNumberNumber] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');

  const commonBills = [
    { name: 'KPLC (Electricity)', number: '888880' },
    { name: 'Nairobi Water', number: '533000' },
    { name: 'DSTV', number: '320320' },
    { name: 'Zuku', number: '320320' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (businessNumber && accountNumber && amount) {
      onSubmit(businessNumber, accountNumber, parseFloat(amount));
      setBusinessNumber('');
      setAccountNumber('');
      setAmount('');
    }
  };

  const handleSelectBill = (number: string) => {
    setBusinessNumber(number);
  };

  return (
    <ServiceModal isOpen={isOpen} onClose={onClose} title="Pay Bill" onSubmit={() => {}}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Business Number</label>
          <input
            type="text"
            value={businessNumber}
            onChange={(e) => setBusinessNumber(e.target.value)}
            placeholder="Enter business number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">Common Bills:</p>
          <div className="space-y-2">
            {commonBills.map(bill => (
              <button
                key={bill.number}
                type="button"
                onClick={() => handleSelectBill(bill.number)}
                className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-green-50 hover:border-green-500 transition-colors"
              >
                <p className="font-medium text-gray-900">{bill.name}</p>
                <p className="text-sm text-gray-600">{bill.number}</p>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="Enter account number"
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
            min="1"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xl font-semibold"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Pay Bill
        </button>
      </form>
    </ServiceModal>
  );
};