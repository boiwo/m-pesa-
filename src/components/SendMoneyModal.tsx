import React, { useState } from 'react';
import { X, User, Phone } from 'lucide-react';
import { Contact } from '../types';
import { ContactList } from './ContactList';

interface SendMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (phone: string, amount: number, name?: string) => void;
  contacts: Contact[];
}

export const SendMoneyModal: React.FC<SendMoneyModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  contacts
}) => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [showContacts, setShowContacts] = useState(true);

  const handleSelectContact = (contact: Contact) => {
    setPhone(contact.phone);
    setName(contact.name);
    setShowContacts(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && amount) {
      onSubmit(phone, parseFloat(amount), name);
      setPhone('');
      setAmount('');
      setName('');
      setShowContacts(true);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Send Money</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-4">
          {showContacts && !phone ? (
            <ContactList contacts={contacts} onSelectContact={handleSelectContact} />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone size={16} className="inline mr-2" />
                  Phone Number
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User size={16} className="inline mr-2" />
                  Recipient Name (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount (KES)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  min="10"
                  max="150000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-2xl font-semibold"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">Min: KES 10 • Max: KES 150,000</p>
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowContacts(true);
                    setPhone('');
                    setName('');
                  }}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Send Money
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};