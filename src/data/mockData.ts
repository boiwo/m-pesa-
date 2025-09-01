import { Transaction, Contact, User } from '../types';

export const mockUser: User = {
  name: "John Doe",
  phone: "254712345678",
  balance: 15750.50,
  pin: "1234"
};

export const mockContacts: Contact[] = [
  { id: '1', name: 'Jane Smith', phone: '254701234567', avatar: 'JS' },
  { id: '2', name: 'Mike Johnson', phone: '254722345678', avatar: 'MJ' },
  { id: '3', name: 'Sarah Wilson', phone: '254733456789', avatar: 'SW' },
  { id: '4', name: 'David Brown', phone: '254744567890', avatar: 'DB' },
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'send',
    amount: 500,
    recipient: 'Jane Smith',
    phone: '254701234567',
    status: 'completed',
    date: new Date('2024-01-15T10:30:00'),
    fee: 5
  },
  {
    id: '2',
    type: 'airtime',
    amount: 100,
    phone: '254712345678',
    status: 'completed',
    date: new Date('2024-01-14T15:20:00'),
    fee: 0
  },
  {
    id: '3',
    type: 'paybill',
    amount: 2500,
    reference: 'KPLC - Electricity Bill',
    status: 'completed',
    date: new Date('2024-01-13T09:15:00'),
    fee: 25
  },
  {
    id: '4',
    type: 'receive',
    amount: 1000,
    recipient: 'Mike Johnson',
    phone: '254722345678',
    status: 'completed',
    date: new Date('2024-01-12T14:45:00'),
    fee: 0
  },
  {
    id: '5',
    type: 'withdraw',
    amount: 3000,
    reference: 'Agent: 12345',
    status: 'completed',
    date: new Date('2024-01-11T11:30:00'),
    fee: 30
  }
];