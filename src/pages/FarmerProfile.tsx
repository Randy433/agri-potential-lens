import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockFarmers } from '@/data/mockFarmers';
import ReputationBadge from '@/components/ReputationBadge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  Scale, 
  Users, 
  Database,
  History,
  ShieldCheck
} from 'lucide-react';

const FarmerProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const farmer = mockFarmers.find(f => f.id === id);

  if (!farmer) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Farmer not found</h2>
        <Link to="/" className="text-emerald-600 mt-4 inline-block hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  const signalIcons: Record<string, React.ReactNode> = {
    financial: <TrendingUp className="h-5 w-5 text-blue-600" />,
    operational: <Scale className="h-5 w-5 text-emerald-600" />,
    community: <Users className="h-5 w-5 text-purple-600" />,
    repayment: <CheckCircle2 className="h-5 w-5 text-amber-600" />,
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-6 group">
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Basic Info & Summary */}
        <div className="space-y-6">
          <Card className="border-slate-200">
            <CardContent className="pt-8 flex flex-col items-center text-center">
              <Avatar className="h-32 w-32 border-4 border-white shadow-lg mb-4">
                <AvatarImage src={farmer.avatar} alt={farmer.name} />
                <AvatarFallback>{farmer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h1 className="text-2xl font-bold text-slate-900">{farmer.name}</h1>
              <div className="flex items-center text-slate-500 mt-1 mb-4">
                <MapPin className="h-4 w-4 mr-1" />
                {farmer.location}
              </div>
              <ReputationBadge score={farmer.reputationScore} size="lg" className="mb-6" />
              
              <div className="w-full grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                <div className="text-center">
                  <div className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">Repayments</div>
                  <div className="text-lg font-bold text-slate-900">{farmer.totalLoansRepaid}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">Experience</div>
                  <div className="text-lg font-bold text-slate-900">{farmer.experienceYears} Years</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">Land Size</div>
                  <div className="text-lg font-bold text-slate-900">{farmer.landSize}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-emerald-900 text-white overflow-hidden relative">
            <ShieldCheck className="absolute -bottom-4 -right-4 h-24 w-24 text-emerald-800 opacity-50" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                Portable Trust Layer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-emerald-100 text-sm leading-relaxed mb-4">
                This profile contains verified alternative data signals. Lenders can use this portable reputation layer to make informed credit decisions for farmers without traditional collateral.
              </p>
              <button className="w-full bg-white text-emerald-900 font-bold py-2 rounded text-sm hover:bg-emerald-50 transition-colors">
                Export Verified Data
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Middle & Right Column: Verified Signals & History */}
        <div className="md:col-span-2 space-y-6">
          {/* Verified Signals */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-900">
                  <Database className="h-5 w-5 text-emerald-600" />
                  Verified Alternative Signals
                </CardTitle>
                <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">
                  {farmer.signals.length} Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {farmer.signals.map((signal, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50 transition-colors group">
                    <div className="mt-0.5">
                      {signalIcons[signal.category]}
                    </div>
                    <div>
                      <div className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-0.5">
                        {signal.category.charAt(0).toUpperCase() + signal.category.slice(1)}
                      </div>
                      <div className="text-sm font-bold text-slate-900 mb-0.5 group-hover:text-emerald-700 transition-colors">
                        {signal.label}
                      </div>
                      <div className="text-sm text-slate-600">
                        {signal.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Agricultural Performance */}
          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-xl font-bold flex items-center gap-2 text-slate-900">
                <History className="h-5 w-5 text-emerald-600" />
                Yield History
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-4 font-bold text-slate-500 text-sm">Year</th>
                      <th className="py-4 font-bold text-slate-500 text-sm">Crop</th>
                      <th className="py-4 font-bold text-slate-500 text-sm text-right">Yield (Tons)</th>
                      <th className="py-4 font-bold text-slate-500 text-sm text-right">Verification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {farmer.history.map((record, idx) => (
                      <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                        <td className="py-4 font-medium text-slate-900 flex items-center gap-2">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          {record.year}
                        </td>
                        <td className="py-4">
                          <Badge variant="secondary" className="bg-slate-100 text-slate-700 font-medium border-slate-200">
                            {record.crop}
                          </Badge>
                        </td>
                        <td className="py-4 text-right font-bold text-slate-900">
                          {record.yield}
                        </td>
                        <td className="py-4 text-right">
                          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-100 inline-flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            {record.verifiedBy}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FarmerProfile;
