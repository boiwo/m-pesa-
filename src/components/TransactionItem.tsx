import React from 'react';
import { Transaction } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Smartphone, 
  Receipt, 
  ShoppingCart, 
  Banknote 
} from 'lucide-react';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const getIcon = () => {
    switch (transaction.type) {
      case 'send':
        return <ArrowUpRight className="text-red-500" size={20} />;
      case 'receive':
        return <ArrowDownLeft className="text-green-500" size={20} />;
      case 'airtime':
        return <Smartphone className="text-blue-500" size={20} />;
      case 'paybill':
        return <Receipt className="text-purple-500" size={20} />;
      case 'buygoods':
        return <ShoppingCart className="text-orange-500" size={20} />;
      case 'withdraw':
        return <Banknote className="text-indigo-500" size={20} />;
      default:
        return <ArrowUpRight className="text-gray-500" size={20} />;
    }
  };

  const getTitle = () => {
    switch (transaction.type) {
      case 'send':
        return `Sent to ${transaction.recipient}`;
      case 'receive':
        return `Received from ${transaction.recipient}`;
      case 'airtime':
        return 'Airtime Purchase';
      case 'paybill':
        return transaction.reference || 'Bill Payment';
      case 'buygoods':
        return 'Buy Goods';
      case 'withdraw':
        return 'Cash Withdrawal';
      default:
        return 'Transaction';
    }
  };

  const getAmount = () => {
    const prefix = transaction.type === 'receive' ? '+' : '-';
    return `${prefix}KES ${transaction.amount.toLocaleString()}`;
  };

  const getAmountColor = () => {
    return transaction.type === 'receive' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex items-center space-x-4">
        <div className="p-2 bg-gray-50 rounded-full">
          {getIcon()}
        </div>
        <div>
          <h4 className="font-medium text-gray-900">{getTitle()}</h4>
          <p className="text-sm text-gray-500">
            {transaction.date.toLocaleDateString()} • {transaction.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold ${getAmountColor()}`}>
          {getAmount()}
        </p>
        <p className="text-xs text-gray-500">
          {transaction.status}
        </p>
      </div>
    </div>
  );
};