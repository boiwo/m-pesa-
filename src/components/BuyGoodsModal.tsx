import React, { useState } from 'react';
import { ServiceModal } from './ServiceModal';
import { QrCode, Store } from 'lucide-react';

interface BuyGoodsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tillNumber: string, amount: number, description?: string) => void;
}

export const BuyGoodsModal: React.FC<BuyGoodsModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [tillNumber, setTillNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'till' | 'qr'>('till');

  const commonStores = [
    { name: 'Naivas Supermarket', till: '123456' },
    { name: 'Carrefour', till: '234567' },
    { name: 'Java House', till: '345678' },
    { name: 'KFC', till: '456789' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tillNumber && amount) {
      onSubmit(tillNumber, parseFloat(amount), description);
      setTillNumber('');
      setAmount('');
      setDescription('');
    }
  };

  const handleSelectStore = (till: string, storeName: string) => {
    setTillNumber(till);
    setDescription(`Payment to ${storeName}`);
  };

  return (
    <ServiceModal isOpen={isOpen} onClose={onClose} title="Buy Goods & Services" onSubmit={() => {}}>
      <div className="space-y-6">
        {/* Payment Method Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod('till')}
              className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
                paymentMethod === 'till' 
                  ? 'border-green-500 bg-green-50 text-green-700' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <Store size={24} />
              <span className="text-sm font-medium">Till Number</span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('qr')}
              className={`p-4 border rounded-lg flex flex-col items-center space-y-2 transition-colors ${
                paymentMethod === 'qr' 
                  ? 'border-green-500 bg-green-50 text-green-700' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <QrCode size={24} />
              <span className="text-sm font-medium">QR Code</span>
            </button>
          </div>
        </div>

        {paymentMethod === 'qr' ? (
          <div className="text-center py-8">
            <QrCode size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Scan QR Code</h3>
            <p className="text-gray-600">Use your camera to scan the merchant's QR code</p>
            <button className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
              Open Camera
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Till Number</label>
              <input
                type="text"
                value={tillNumber}
                onChange={(e) => setTillNumber(e.target.value)}
                placeholder="Enter till number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Popular Stores:</p>
              <div className="space-y-2">
                {commonStores.map(store => (
                  <button
                    key={store.till}
                    type="button"
                    onClick={() => handleSelectStore(store.till, store.name)}
                    className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-green-50 hover:border-green-500 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Store size={16} className="text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{store.name}</p>
                        <p className="text-sm text-gray-600">Till: {store.till}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are you buying?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Transaction Fee:</strong> KES {amount ? Math.max(0, parseFloat(amount || '0') * 0.005).toFixed(0) : '0'}
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Pay Merchant
            </button>
          </form>
        )}
      </div>
    </ServiceModal>
  );
};