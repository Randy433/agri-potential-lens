export interface FarmerSignal {
  label: string;
  value: string | number;
  status: 'verified' | 'pending' | 'unverified';
  category: 'financial' | 'operational' | 'community' | 'repayment';
}

export interface Farmer {
  id: string;
  name: string;
  location: string;
  avatar: string;
  cropTypes: string[];
  landSize: string;
  experienceYears: number;
  reputationScore: number;
  totalLoansRepaid: number;
  signals: FarmerSignal[];
  history: {
    year: number;
    yield: number;
    crop: string;
    verifiedBy: string;
  }[];
}
