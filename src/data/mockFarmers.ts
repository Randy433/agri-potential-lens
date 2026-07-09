import { Farmer } from '../types/farmer';

export const mockFarmers: Farmer[] = [
  {
    id: 'f1',
    name: 'Samuel Okoro',
    location: 'Kaduna State, Nigeria',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Samuel',
    cropTypes: ['Maize', 'Soybeans'],
    landSize: '5.5 Hectares',
    experienceYears: 12,
    reputationScore: 842,
    totalLoansRepaid: 4,
    signals: [
      { label: 'Cooperative Membership', value: 'Active (Kaduna Maize Growers)', status: 'verified', category: 'community' },
      { label: 'Equipment Ownership', value: 'Tractor (Shared Ownership)', status: 'verified', category: 'operational' },
      { label: 'Mobile Money Usage', value: 'High Frequency', status: 'verified', category: 'financial' },
      { label: 'Last Season Repayment', value: 'On-time (100%)', status: 'verified', category: 'repayment' },
      { label: 'Land Documentation', value: 'Verified C of O', status: 'verified', category: 'operational' },
    ],
    history: [
      { year: 2023, yield: 4.2, crop: 'Maize', verifiedBy: 'AgroData Partner' },
      { year: 2022, yield: 3.8, crop: 'Maize', verifiedBy: 'Coop Admin' },
    ]
  },
  {
    id: 'f2',
    name: 'Amina Bello',
    location: 'Kano State, Nigeria',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
    cropTypes: ['Rice'],
    landSize: '3.2 Hectares',
    experienceYears: 8,
    reputationScore: 795,
    totalLoansRepaid: 3,
    signals: [
      { label: 'Warehouse Receipts', value: '5 Receipts (2023)', status: 'verified', category: 'financial' },
      { label: 'Irrigation Access', value: 'Solar-powered Pump', status: 'verified', category: 'operational' },
      { label: 'Community Trust Score', value: 'Top 10%', status: 'verified', category: 'community' },
      { label: 'Pesticide Compliance', value: 'Eco-certified', status: 'verified', category: 'operational' },
    ],
    history: [
      { year: 2023, yield: 5.1, crop: 'Rice', verifiedBy: 'Water Board' },
    ]
  },
  {
    id: 'f3',
    name: 'John Mwangi',
    location: 'Kiambu, Kenya',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    cropTypes: ['Coffee', 'Maize'],
    landSize: '2.8 Hectares',
    experienceYears: 15,
    reputationScore: 910,
    totalLoansRepaid: 7,
    signals: [
      { label: 'Direct Offtake Contract', value: 'Fairtrade Certified', status: 'verified', category: 'financial' },
      { label: 'Digital Wallet Record', value: '3-Year History', status: 'verified', category: 'financial' },
      { label: 'Training Certification', value: 'Modern Agronomy 101', status: 'verified', category: 'community' },
    ],
    history: [
      { year: 2023, yield: 2.1, crop: 'Coffee', verifiedBy: 'Export Board' },
    ]
  },
  {
    id: 'f4',
    name: 'Fatima Zahra',
    location: 'Maradi, Niger',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    cropTypes: ['Cowpea', 'Millet'],
    landSize: '4.0 Hectares',
    experienceYears: 6,
    reputationScore: 710,
    totalLoansRepaid: 1,
    signals: [
      { label: 'Micro-Insurance Policy', value: 'Climate-indexed (Active)', status: 'verified', category: 'financial' },
      { label: 'Cooperative Savings', value: 'Regular Contributions', status: 'verified', category: 'community' },
    ],
    history: [
      { year: 2023, yield: 1.8, crop: 'Millet', verifiedBy: 'Regional Coop' },
    ]
  },
  {
    id: 'f5',
    name: 'David Chimba',
    location: 'Lusaka, Zambia',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    cropTypes: ['Sunflower', 'Maize'],
    landSize: '10.2 Hectares',
    experienceYears: 20,
    reputationScore: 885,
    totalLoansRepaid: 5,
    signals: [
      { label: 'GPS Land Mapping', value: 'Digital Boundary (Verified)', status: 'verified', category: 'operational' },
      { label: 'Fertilizer Purchase History', value: 'Consistent (5 Seasons)', status: 'verified', category: 'operational' },
      { label: 'Peer Reference', value: 'Highly Recommended', status: 'verified', category: 'community' },
    ],
    history: [
      { year: 2023, yield: 6.5, crop: 'Sunflower', verifiedBy: 'GIS Partner' },
    ]
  }
];
