
export interface BankAccount {
  accountName: string;
  provider: string;
  walletNumber: string;
}

export interface User {
  phoneNumber: string;
  balance: number;
  totalEarnings: number;
  withdrawableBalance: number;
  referralCode: string;
  invitedBy?: string;
  activeProducts: string[];
  hasMadeDeposit: boolean;
  spinsAvailable: number;
  bankAccount?: BankAccount;
  password?: string;
  lastTaskDate?: string; 
  tasksCompletedToday?: number;
  // حقول الحماية المتقدمة
  securityHash?: string;
  loginAttempts?: number;
  lockUntil?: string;
  isBanned?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  duration: number;
  dailyIncomeMin: number;
  dailyIncomeMax: number;
  isLocked?: boolean;
}

export interface Transaction {
  id: string;
  userPhone: string;
  type: 'deposit' | 'withdraw' | 'earnings' | 'referral';
  amount: number;
  status: 'pending' | 'completed' | 'rejected';
  date: string;
  description: string;
  senderPhone?: string;
  screenshot?: string;
  bankDetails?: string;
}

export enum View {
  LOGIN = 'login',
  REGISTER = 'register',
  DASHBOARD = 'dashboard',
  PRODUCTS = 'products',
  DEPOSIT = 'deposit',
  WITHDRAW = 'withdraw',
  REFERRAL = 'referral',
  TASKS = 'tasks',
  WHEEL = 'wheel',
  CUSTOMER_SERVICE = 'customer_service',
  PROFILE = 'profile',
  HISTORY = 'history',
  PRIVACY = 'privacy',
  TERMS = 'terms',
  PAYMENT_GATEWAY = 'payment_gateway',
  BANK_ACCOUNT = 'bank_account',
  SETTINGS = 'settings',
  INSTALL_APP = 'install_app',
  ADMIN_LOGIN = 'admin_login',
  ADMIN_DASHBOARD = 'admin_dashboard'
}
