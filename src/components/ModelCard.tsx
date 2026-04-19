import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { AIModel } from '../data/models';

interface Props {
  model: AIModel;
}

export const ModelCard = ({ model }: Props) => {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-8 transition-colors hover:border-blue-200 group flex flex-col h-full relative overflow-hidden">
      <div className="flex justify-between items-start mb-8">
        <div className="bg-white border border-gray-100 p-3 rounded-sm">
          <img src={model.logo} alt={model.name} className="w-10 h-10 object-contain" />
        </div>
        <div className="text-gray-400 text-[10px] font-bold px-3 py-1 rounded-sm border border-gray-100 uppercase tracking-widest">
          {model.provider}
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
        {model.name}
      </h3>
      
      <p className="text-gray-500 text-sm mb-8 flex-grow leading-relaxed line-clamp-3">
        {model.overview}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-10">
        <span className="text-[10px] uppercase tracking-wider font-extrabold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-sm flex items-center gap-1.5 border border-blue-100">
          <Sparkles className="w-3.5 h-3.5" />
          {model.contextMax}
        </span>
        <span className={`text-[10px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-sm border ${
          model.type === 'Open-weight' 
            ? 'bg-green-50 text-green-700 border-green-100' 
            : 'bg-gray-50 text-gray-600 border-gray-200'
        }`}>
          {model.type}
        </span>
      </div>
      
      <Link 
        to={`/modelo/${model.id}`}
        className="flex items-center justify-center gap-3 w-full border border-gray-800 text-gray-800 font-semibold py-3 px-6 rounded-sm transition-all hover:bg-gray-800 hover:text-white active:scale-[0.98]"
      >
        Análise Completa
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};
