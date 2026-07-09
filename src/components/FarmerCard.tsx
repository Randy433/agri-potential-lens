import React from 'react';
import { Link } from 'react-router-dom';
import { Farmer } from '@/types/farmer';
import ReputationBadge from './ReputationBadge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MapPin, ArrowRight, TrendingUp } from 'lucide-react';

interface FarmerCardProps {
  farmer: Farmer;
}

const FarmerCard: React.FC<FarmerCardProps> = ({ farmer }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 border-slate-200">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <Avatar className="h-12 w-12 border border-slate-100">
              <AvatarImage src={farmer.avatar} alt={farmer.name} />
              <AvatarFallback>{farmer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-slate-900 leading-tight">{farmer.name}</h3>
              <div className="flex items-center text-slate-500 text-sm mt-1">
                <MapPin className="h-3 w-3 mr-1" />
                {farmer.location}
              </div>
            </div>
          </div>
          <ReputationBadge score={farmer.reputationScore} size="sm" />
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {farmer.cropTypes.map(crop => (
            <Badge key={crop} variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100">
              {crop}
            </Badge>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Land Size</span>
            <span className="text-slate-900 font-medium">{farmer.landSize}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Experience</span>
            <span className="text-slate-900 font-medium">{farmer.experienceYears} Years</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-slate-700">
              <TrendingUp className="h-4 w-4 mr-2 text-emerald-600" />
              <span className="text-sm font-medium">{farmer.totalLoansRepaid} Loans Repaid</span>
            </div>
            <div className="text-xs text-slate-400">
              {farmer.signals.length} Verified Signals
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-slate-50 p-0 border-t border-slate-100">
        <Link 
          to={`/farmer/${farmer.id}`} 
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
        >
          View Full Profile
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
};

export default FarmerCard;
