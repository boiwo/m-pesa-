import React, { useState } from 'react';
import { ServiceModal } from './ServiceModal';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (agentNumber: string, amount: number) => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [agentNumber, setAgentNumber] = useState('');
  const [amount, setAmount] = useState('');

  const quickAmounts = [500, 1000, 2000, 5000, 10000];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (agentNumber && amount) {
      onSubmit(agentNumber, parseFloat(amount));
      setAgentNumber('');
      setAmount('');
    }
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  return (
    <ServiceModal isOpen={isOpen} onClose={onClose} title="Withdraw Cash" onSubmit={() => {}}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Agent Number</label>
          <input
            type="text"
            value={agentNumber}
            onChange={(e) => setAgentNumber(e.target.value)}
            placeholder="Enter agent number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Find this number at any M-Pesa agent</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Amount (KES)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="50"
            max="70000"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-xl font-semibold"
            required
          />
          <p className="text-sm text-gray-500 mt-1">Min: KES 50 • Max: KES 70,000</p>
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
                KES {value.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> Visit the agent with this withdrawal code to collect your cash. 
            Withdrawal fee: KES {amount ? Math.max(10, parseFloat(amount || '0') * 0.01).toFixed(0) : '10'}
          </p>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Generate Withdrawal Code
        </button>
      </form>
    </ServiceModal>
  );
};