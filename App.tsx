import React, { useState, useEffect } from 'react';
import { Heart, Users, DollarSign, Activity, Send, Eye, Wallet, X, CheckCircle, AlertCircle, Lock } from 'lucide-react';

// Enhanced charity type to track real-time updates
interface Charity {
  address: string;
  name: string;
  totalDonations: number;
  availableFunds: number;
  expenses: number;
  donationCount: number;
}

interface Donation {
  donor: string;
  amount: number;
  timestamp: number;
  message: string;
  charityAddress: string;
  txHash?: string;
}

// Mock data with enhanced tracking
const initialCharities: Charity[] = [
  {
    address: '0x1234...5678',
    name: 'Children Education Fund',
    totalDonations: 15420,
    availableFunds: 12340,
    expenses: 3080,
    donationCount: 47
  },
  {
    address: '0xabcd...efgh',
    name: 'Clean Water Initiative',
    totalDonations: 23580,
    availableFunds: 18900,
    expenses: 4680,
    donationCount: 62
  },
  {
    address: '0xfood...poor',
    name: 'Food for Poor',
    totalDonations: 9800,
    availableFunds: 7500,
    expenses: 2300,
    donationCount: 29
  }
];

const initialDonations: Donation[] = [
  {
    donor: '0x9876...5432',
    amount: 500,
    timestamp: Date.now() - 3600000,
    message: 'For the children!',
    charityAddress: '0x1234...5678',
    txHash: '0xabc123...'
  },
  {
    donor: '0xfedc...ba98',
    amount: 1200,
    timestamp: Date.now() - 7200000,
    message: 'Keep up the great work',
    charityAddress: '0x1234...5678',
    txHash: '0xdef456...'
  }
];

interface CharityCardProps {
  charity: Charity;
  onDonate: (charity: Charity) => void;
  onViewDetails: (charity: Charity) => void;
}

const CharityCard: React.FC<CharityCardProps> = ({ charity, onDonate, onViewDetails }) => {
  const utilizationRate = ((charity.expenses / charity.totalDonations) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <Heart className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{charity.name}</h3>
            <p className="text-gray-500 text-sm">{charity.address}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <DollarSign className="text-green-600 w-4 h-4" />
            <span className="text-green-800 font-semibold text-sm">Total Raised</span>
          </div>
          <p className="text-green-900 font-bold text-lg">{charity.totalDonations.toLocaleString()} APT</p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Users className="text-blue-600 w-4 h-4" />
            <span className="text-blue-800 font-semibold text-sm">Donors</span>
          </div>
          <p className="text-blue-900 font-bold text-lg">{charity.donationCount}</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600 text-sm">Fund Utilization</span>
          <span className="text-gray-800 font-semibold text-sm">{utilizationRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(parseFloat(utilizationRate), 100)}%` }}
          ></div>
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={() => onDonate(charity)}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>Donate</span>
        </button>
        <button
          onClick={() => onViewDetails(charity)}
          className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 flex items-center justify-center"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

interface TransactionStatusProps {
  status: 'idle' | 'connecting' | 'password' | 'confirming' | 'processing' | 'success' | 'error';
  message: string;
  txHash?: string;
}

const TransactionStatus: React.FC<TransactionStatusProps> = ({ status, message, txHash }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'connecting':
      case 'confirming':
      case 'processing':
        return <div className="animate-spin w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full" />;
      case 'password':
        return <Lock className="w-5 h-5 text-yellow-600" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'border-green-200 bg-green-50 text-green-800';
      case 'error':
        return 'border-red-200 bg-red-50 text-red-800';
      case 'password':
        return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      default:
        return 'border-blue-200 bg-blue-50 text-blue-800';
    }
  };

  if (status === 'idle') return null;

  return (
    <div className={`mb-4 p-3 rounded-lg border flex items-center space-x-2 ${getStatusColor()}`}>
      {getStatusIcon()}
      <div className="flex-1">
        <p className="font-medium">{message}</p>
        {txHash && (
          <p className="text-xs font-mono mt-1">
            Tx: {txHash}
          </p>
        )}
      </div>
    </div>
  );
};

interface PasswordModalProps {
  isOpen: boolean;
  onSubmit: (password: string) => void;
  onCancel: () => void;
  isLoading: boolean;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onSubmit, onCancel, isLoading }) => {
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(password);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60]">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm mx-4 shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="text-white w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Unlock Petra Wallet</h3>
          <p className="text-gray-600 mt-2">Enter your wallet password to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter wallet password"
              disabled={isLoading}
              autoFocus
            />
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
              disabled={!password || isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Unlocking...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Unlock</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ApprovalModalProps {
  isOpen: boolean;
  charity: Charity;
  amount: string;
  message: string;
  onApprove: () => void;
  onReject: () => void;
  isLoading: boolean;
}

const ApprovalModal: React.FC<ApprovalModalProps> = ({ 
  isOpen, 
  charity, 
  amount, 
  message, 
  onApprove, 
  onReject, 
  isLoading 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60]">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="text-white w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Confirm Transaction</h3>
          <p className="text-gray-600 mt-2">Review and approve your donation</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Transaction Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">To:</span>
                <span className="font-mono text-gray-800">{charity.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Charity:</span>
                <span className="text-gray-800">{charity.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-green-600">{amount} APT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Network Fee:</span>
                <span className="text-gray-800">0.001 APT</span>
              </div>
              {message && (
                <div className="pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Message:</span>
                  <p className="text-gray-800 italic mt-1">"{message}"</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-blue-900">Total Cost:</span>
              <span className="font-bold text-blue-900 text-lg">
                {(parseFloat(amount) + 0.001).toFixed(3)} APT
              </span>
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onReject}
            className="flex-1 px-4 py-2 border border-red-300 text-red-700 rounded-lg font-semibold hover:bg-red-50 transition-colors"
            disabled={isLoading}
          >
            Reject
          </button>
          <button
            onClick={onApprove}
            className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>Approve</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

interface DonationFormProps {
  charity: Charity;
  onClose: () => void;
  onSuccess: (donation: Donation) => void;
}

const DonationForm: React.FC<DonationFormProps> = ({ charity, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [transactionStatus, setTransactionStatus] = useState<{
    status: 'idle' | 'connecting' | 'password' | 'confirming' | 'processing' | 'success' | 'error';
    message: string;
    txHash?: string;
  }>({ status: 'idle', message: '' });

  // Check if Petra wallet is installed
  const isPetraInstalled = () => {
    return typeof window !== 'undefined' && 'aptos' in window;
  };

  // Handle password submission
  const handlePasswordSubmit = async (password: string) => {
    setTransactionStatus({
      status: 'password',
      message: 'Verifying password...'
    });

    try {
      // Simulate password verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo, we'll accept any password that's at least 6 characters
      if (password.length < 6) {
        throw new Error('Invalid password');
      }

      // Simulate getting wallet address after successful authentication
      const mockAddress = `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`;
      setWalletAddress(mockAddress);
      setShowPasswordModal(false);

      setTransactionStatus({
        status: 'success',
        message: 'Wallet unlocked successfully!'
      });

      // Auto-clear success message after 2 seconds
      setTimeout(() => {
        setTransactionStatus({ status: 'idle', message: '' });
      }, 2000);

    } catch (error) {
      setTransactionStatus({
        status: 'error',
        message: 'Invalid password. Please try again.'
      });
    }
  };

  // Connect to Petra wallet
  const connectPetraWallet = async () => {
    if (!isPetraInstalled()) {
      setTransactionStatus({
        status: 'error',
        message: 'Petra Wallet not found. Please install Petra Wallet extension.'
      });
      return false;
    }

    try {
      setTransactionStatus({
        status: 'connecting',
        message: 'Connecting to Petra Wallet...'
      });

      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show password modal
      setShowPasswordModal(true);
      setTransactionStatus({ status: 'idle', message: '' });
      return true;

    } catch (error) {
      setTransactionStatus({
        status: 'error',
        message: 'Failed to connect to Petra Wallet. Please try again.'
      });
      return false;
    }
  };

  // Handle transaction approval
  const handleTransactionApproval = async () => {
    setShowApprovalModal(false);
    
    try {
      setTransactionStatus({
        status: 'processing',
        message: 'Transaction submitted to blockchain. Processing...'
      });

      // Simulate blockchain transaction processing
      await new Promise(resolve => setTimeout(resolve, 4000));

      // Generate mock transaction hash
      const txHash = `0x${Math.random().toString(16).substring(2, 50)}...${Math.random().toString(16).substring(2, 10)}`;

      setTransactionStatus({
        status: 'success',
        message: 'Transaction successful! Donation completed.',
        txHash
      });

      // Create donation record
      const newDonation: Donation = {
        donor: walletAddress,
        amount: parseFloat(amount),
        timestamp: Date.now(),
        message: message || 'Anonymous donation',
        charityAddress: charity.address,
        txHash
      };

      // Auto-disconnect wallet and close form after successful transaction
      setTimeout(() => {
        setWalletAddress('');
        onSuccess(newDonation);
        onClose();
      }, 3000);

    } catch (error) {
      setTransactionStatus({
        status: 'error',
        message: 'Transaction failed. Please try again.'
      });
    }
  };

  // Handle transaction rejection
  const handleTransactionRejection = () => {
    setShowApprovalModal(false);
    setTransactionStatus({
      status: 'error',
      message: 'Transaction rejected by user.'
    });
  };

  // Process donation transaction
  const processDonation = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      setTransactionStatus({
        status: 'error',
        message: 'Please enter a valid donation amount.'
      });
      return;
    }

    if (!walletAddress) {
      const connected = await connectPetraWallet();
      if (!connected) return;
      return; // Exit here as wallet connection will trigger password modal
    }

    // Show approval modal
    setShowApprovalModal(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Donate to {charity.name}</h3>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700"
            disabled={transactionStatus.status === 'processing' || showPasswordModal || showApprovalModal}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <TransactionStatus {...transactionStatus} />

        {walletAddress && (
          <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2">
              <Wallet className="text-green-600 w-4 h-4" />
              <span className="text-green-800 font-medium">Connected:</span>
              <span className="text-green-700 text-sm font-mono">{walletAddress}</span>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Donation Amount (APT) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter amount in APT"
              disabled={transactionStatus.status === 'processing' || showPasswordModal || showApprovalModal}
              min="0.1"
              step="0.1"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Add a message with your donation..."
              disabled={transactionStatus.status === 'processing' || showPasswordModal || showApprovalModal}
              maxLength={200}
            />
            <div className="text-xs text-gray-500 mt-1">
              {message.length}/200 characters
            </div>
          </div>

          {amount && parseFloat(amount) > 0 && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Transaction Summary</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <div className="flex justify-between">
                  <span>Donation Amount:</span>
                  <span>{parseFloat(amount).toFixed(2)} APT</span>
                </div>
                <div className="flex justify-between">
                  <span>Network Fee (est.):</span>
                  <span>0.001 APT</span>
                </div>
                <div className="flex justify-between font-semibold border-t border-blue-300 pt-1 mt-2">
                  <span>Total:</span>
                  <span>{(parseFloat(amount) + 0.001).toFixed(3)} APT</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              disabled={transactionStatus.status === 'processing' || showPasswordModal || showApprovalModal}
            >
              Cancel
            </button>
            <button
              onClick={processDonation}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
              disabled={!amount || parseFloat(amount) <= 0 || transactionStatus.status === 'processing' || showPasswordModal || showApprovalModal}
            >
              {transactionStatus.status === 'processing' ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Processing...</span>
                </>
              ) : walletAddress ? (
                <>
                  <Send className="w-4 h-4" />
                  <span>Donate Now</span>
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  <span>Connect Wallet</span>
                </>
              )}
            </button>
          </div>
        </div>

        <PasswordModal
          isOpen={showPasswordModal}
          onSubmit={handlePasswordSubmit}
          onCancel={() => {
            setShowPasswordModal(false);
            setTransactionStatus({ status: 'idle', message: '' });
          }}
          isLoading={transactionStatus.status === 'password'}
        />

        <ApprovalModal
          isOpen={showApprovalModal}
          charity={charity}
          amount={amount}
          message={message}
          onApprove={handleTransactionApproval}
          onReject={handleTransactionRejection}
          isLoading={transactionStatus.status === 'processing'}
        />
      </div>
    </div>
  );
};

interface DonationHistoryProps {
  charity: Charity;
  donations: Donation[];
  onClose: () => void;
}

const DonationHistory: React.FC<DonationHistoryProps> = ({ charity, donations, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">{charity.name} - Donation History</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl font-bold">
            ×
          </button>
        </div>

        <div className="space-y-4">
          {donations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No donations yet. Be the first to contribute!</p>
            </div>
          ) : (
            donations.map((donation, index) => (
              <div key={index} className="border rounded-lg p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Heart className="text-white w-4 h-4" />
                    </div>
                    <span className="font-mono text-sm text-gray-600">
                      {donation.donor}
                    </span>
                  </div>
                  <span className="font-bold text-green-600">{donation.amount} APT</span>
                </div>
                <p className="text-gray-700 italic">"{donation.message}"</p>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-gray-500 text-xs">
                    {new Date(donation.timestamp).toLocaleString()}
                  </p>
                  {donation.txHash && (
                    <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {donation.txHash}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const CharityDonationTracker: React.FC = () => {
  const [charities, setCharities] = useState<Charity[]>(initialCharities);
  const [selectedCharity, setSelectedCharity] = useState<Charity | null>(null);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [donations, setDonations] = useState<Donation[]>(initialDonations);

  const handleDonate = (charity: Charity) => {
    setSelectedCharity(charity);
    setShowDonationForm(true);
  };

  const handleViewDetails = (charity: Charity) => {
    setSelectedCharity(charity);
    setShowHistory(true);
  };

  const handleDonationSuccess = (newDonation: Donation) => {
    // Add the new donation to the list
    setDonations([newDonation, ...donations]);

    // Update the charity statistics
    setCharities(prevCharities => 
      prevCharities.map(charity => 
        charity.address === newDonation.charityAddress
          ? {
              ...charity,
              totalDonations: charity.totalDonations + newDonation.amount,
              availableFunds: charity.availableFunds + newDonation.amount,
              donationCount: charity.donationCount + 1
            }
          : charity
      )
    );
  };

  // Filter donations for selected charity
  const filteredDonations = selectedCharity
    ? donations.filter(d => d.charityAddress === selectedCharity.address)
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
              <Activity className="text-white w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Charity Donation Tracker
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Transparent, blockchain-powered charity donations with Petra Wallet integration. 
            Track every contribution and see exactly how funds are utilized.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {charities.map((charity) => (
            <CharityCard
              key={charity.address}
              charity={charity}
              onDonate={handleDonate}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {showDonationForm && selectedCharity && (
          <DonationForm
            charity={selectedCharity}
            onClose={() => setShowDonationForm(false)}
            onSuccess={handleDonationSuccess}
          />
        )}

        {showHistory && selectedCharity && (
          <DonationHistory
            charity={selectedCharity}
            donations={filteredDonations}
            onClose={() => setShowHistory(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CharityDonationTracker;