import React, { useState } from 'react';
import { mockFarmers } from '@/data/mockFarmers';
import FarmerCard from '@/components/FarmerCard';
import { Input } from '@/components/ui/input';
import { Search, Filter, ShieldCheck, Info, Users, TrendingUp, Award } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const LenderDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFarmers = mockFarmers.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.cropTypes.some(c => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
    f.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const avgScore = Math.round(mockFarmers.reduce((sum, f) => sum + f.reputationScore, 0) / mockFarmers.length);
  const totalSignals = mockFarmers.reduce((sum, f) => sum + f.signals.length, 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              Lender Dashboard
              <ShieldCheck className="h-8 w-8 text-emerald-600" />
            </h1>
            <p className="text-slate-500 mt-1">Discover creditworthy farmers through verified alternative data signals.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search farmers, crops, or regions..." 
                className="pl-10 border-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-md bg-white text-slate-700 hover:bg-slate-50 transition-colors font-medium shrink-0">
              <Filter className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="bg-emerald-50 p-2.5 rounded-lg">
            <Users className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{mockFarmers.length}</div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Farmers Found</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="bg-blue-50 p-2.5 rounded-lg">
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{avgScore}</div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Avg. Reputation</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="bg-purple-50 p-2.5 rounded-lg">
            <Award className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{totalSignals}</div>
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">Verified Signals</div>
          </div>
        </div>
      </div>

      <Alert className="mb-8 bg-emerald-50 border-emerald-100 text-emerald-800">
        <Info className="h-4 w-4 text-emerald-600" />
        <AlertTitle className="font-bold">Pilot Phase: Verified Signals Active</AlertTitle>
        <AlertDescription>
          All farmers listed here have verified alternative data signals. This Reputation Layer provides credit insights for farmers without traditional bank records.
        </AlertDescription>
      </Alert>

      {filteredFarmers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFarmers.map(farmer => (
            <FarmerCard key={farmer.id} farmer={farmer} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-slate-200">
          <Search className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No farmers match your current search.</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
};

export default LenderDashboard;
