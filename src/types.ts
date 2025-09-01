export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'withdraw' | 'airtime' | 'paybill' | 'buygoods';
  amount: number;
  recipient?: string;
  phone?: string;
  reference?: string;
  status: 'completed' | 'pending' | 'failed';
  date: Date;
  fee: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
}

export interface User {
  name: string;
  phone: string;
  balance: number;
  pin: string;
}