import React, { useState } from 'react';
import { 
  Send, 
  Smartphone, 
  Receipt, 
  ShoppingCart, 
  Banknote, 
  History,
  User,
  Eye,
  EyeOff,
  Menu
} from 'lucide-react';
import { ServiceCard } from './components/ServiceCard';
import { TransactionItem } from './components/TransactionItem';
import { SendMoneyModal } from './components/SendMoneyModal';
import { AirtimeModal } from './components/AirtimeModal';
import { PayBillModal } from './components/PayBillModal';
import { WithdrawModal } from './components/WithdrawModal';
import { BuyGoodsModal } from './components/BuyGoodsModal';
import { ServiceModal } from './components/ServiceModal';
import { PinInput } from './components/PinInput';
import { mockUser, mockContacts, mockTransactions } from './data/mockData';
import { Transaction } from './types';

type ActiveModal = 
  | 'send-money' 
  | 'airtime' 
  | 'pay-bill' 
  | 'buy-goods' 
  | 'withdraw' 
  | 'history' 
  | 'profile'
  | null;

function App() {
  const [user, setUser] = useState(mockUser);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [showBalance, setShowBalance] = useState(true);
  const [pinModal, setPinModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    onSuccess: () => void;
  }>({
    isOpen: false,
    title: '',
    description: '',
    onSuccess: () => {}
  });

  const handleServiceAction = (action: ActiveModal, title: string, description: string) => {
    setPinModal({
      isOpen: true,
      title,
      description,
      onSuccess: () => setActiveModal(action)
    });
  };

  const handlePinSubmit = (pin: string) => {
    if (pin === user.pin) {
      setPinModal({ ...pinModal, isOpen: false });
      pinModal.onSuccess();
    } else {
      alert('Invalid PIN. Please try again.');
    }
  };

  const handleSendMoney = (phone: string, amount: number, name?: string) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'send',
      amount,
      recipient: name || phone,
      phone,
      status: 'completed',
      date: new Date(),
      fee: Math.max(5, amount * 0.01)
    };

    setTransactions([newTransaction, ...transactions]);
    setUser({ ...user, balance: user.balance - amount - newTransaction.fee });
    setActiveModal(null);
    alert(`Successfully sent KES ${amount} to ${name || phone}`);
  };

  const handleBuyAirtime = (phone: string, amount: number) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'airtime',
      amount,
      phone,
      status: 'completed',
      date: new Date(),
      fee: 0
    };

    setTransactions([newTransaction, ...transactions]);
    setUser({ ...user, balance: user.balance - amount });
    setActiveModal(null);
    alert(`Successfully bought KES ${amount} airtime for ${phone}`);
  };

  const handlePayBill = (businessNumber: string, accountNumber: string, amount: number) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'paybill',
      amount,
      reference: `Business: ${businessNumber} - Account: ${accountNumber}`,
      status: 'completed',
      date: new Date(),
      fee: Math.max(10, amount * 0.005)
    };

    setTransactions([newTransaction, ...transactions]);
    setUser({ ...user, balance: user.balance - amount - newTransaction.fee });
    setActiveModal(null);
    alert(`Successfully paid KES ${amount} to business ${businessNumber}`);
  };

  const handleWithdraw = (agentNumber: string, amount: number) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'withdraw',
      amount,
      reference: `Agent: ${agentNumber}`,
      status: 'completed',
      date: new Date(),
      fee: Math.max(10, amount * 0.01)
    };

    setTransactions([newTransaction, ...transactions]);
    setUser({ ...user, balance: user.balance - amount - newTransaction.fee });
    setActiveModal(null);
    
    const withdrawalCode = Math.random().toString(36).substring(2, 10).toUpperCase();
    alert(`Withdrawal successful! Your code is: ${withdrawalCode}\nPresent this code to agent ${agentNumber} to collect KES ${amount}`);
  };

  const handleBuyGoods = (tillNumber: string, amount: number, description?: string) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'buygoods',
      amount,
      reference: description || `Till: ${tillNumber}`,
      status: 'completed',
      date: new Date(),
      fee: Math.max(0, amount * 0.005)
    };

    setTransactions([newTransaction, ...transactions]);
    setUser({ ...user, balance: user.balance - amount - newTransaction.fee });
    setActiveModal(null);
    alert(`Successfully paid KES ${amount} to till ${tillNumber}`);
  };

  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-green-600">M-Pesa</h1>
                <p className="text-sm text-gray-600">Hello, {user.name}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Menu size={20} className="text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Balance Card */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100">M-Pesa Balance</span>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="text-green-100 hover:text-white transition-colors"
            >
              {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="text-3xl font-bold">
            {showBalance ? `KES ${user.balance.toLocaleString('en-KE', { minimumFractionDigits: 2 })}` : '••••••'}
          </div>
          <p className="text-green-100 text-sm mt-1">Available balance</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">M-Pesa Services</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <ServiceCard
            icon={Send}
            title="Send Money"
            description="Send money to anyone"
            onClick={() => handleServiceAction('send-money', 'Send Money', 'Enter your PIN to send money')}
          />
          <ServiceCard
            icon={Smartphone}
            title="Buy Airtime"
            description="Top up your phone"
            onClick={() => handleServiceAction('airtime', 'Buy Airtime', 'Enter your PIN to buy airtime')}
          />
          <ServiceCard
            icon={Receipt}
            title="Pay Bill"
            description="Pay your bills easily"
            onClick={() => handleServiceAction('pay-bill', 'Pay Bill', 'Enter your PIN to pay bills')}
          />
          <ServiceCard
            icon={ShoppingCart}
            title="Buy Goods"
            description="Pay for goods & services"
            onClick={() => handleServiceAction('buy-goods', 'Buy Goods', 'Enter your PIN to buy goods')}
          />
          <ServiceCard
            icon={Banknote}
            title="Withdraw"
            description="Withdraw cash"
            onClick={() => handleServiceAction('withdraw', 'Withdraw Cash', 'Enter your PIN to withdraw cash')}
          />
          <ServiceCard
            icon={History}
            title="History"
            description="View transaction history"
            onClick={() => setActiveModal('history')}
          />
        </div>

        {/* Recent Transactions */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
            <button
              onClick={() => setActiveModal('history')}
              className="text-green-600 text-sm font-medium hover:text-green-700 transition-colors"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentTransactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <SendMoneyModal
        isOpen={activeModal === 'send-money'}
        onClose={() => setActiveModal(null)}
        onSubmit={handleSendMoney}
        contacts={mockContacts}
      />

      <AirtimeModal
        isOpen={activeModal === 'airtime'}
        onClose={() => setActiveModal(null)}
        onSubmit={handleBuyAirtime}
        userPhone={user.phone}
      />

      <PayBillModal
        isOpen={activeModal === 'pay-bill'}
        onClose={() => setActiveModal(null)}
        onSubmit={handlePayBill}
      />

      <WithdrawModal
        isOpen={activeModal === 'withdraw'}
        onClose={() => setActiveModal(null)}
        onSubmit={handleWithdraw}
      />

      <BuyGoodsModal
        isOpen={activeModal === 'buy-goods'}
        onClose={() => setActiveModal(null)}
        onSubmit={handleBuyGoods}
      />

      {/* Transaction History Modal */}
      <ServiceModal
        isOpen={activeModal === 'history'}
        onClose={() => setActiveModal(null)}
        title="Transaction History"
        onSubmit={() => {}}
      >
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {transactions.map(transaction => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      </ServiceModal>

      {/* PIN Input Modal */}
      <PinInput
        isOpen={pinModal.isOpen}
        onClose={() => setPinModal({ ...pinModal, isOpen: false })}
        onSubmit={handlePinSubmit}
        title={pinModal.title}
        description={pinModal.description}
      />
    </div>
  );
}

export default App;