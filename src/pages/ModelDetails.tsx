import { useParams, Link } from 'react-router-dom';
import { aiModels } from '../data/models';
import { Layout } from '../components/Layout';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Zap, 
  Cpu, 
  BookOpen, 
  ExternalLink,
  Target,
  Sparkles,
  CreditCard,
  Briefcase
} from 'lucide-react';

export const ModelDetails = () => {
  const { id } = useParams<{ id: string }>();
  const model = aiModels.find(m => m.id === id);

  if (!model) {
    return (
      <Layout>
        <div className="py-24 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 uppercase tracking-widest text-xs opacity-50">Modelo não encontrado</h2>
          <Link to="/" className="text-blue-600 font-bold hover:underline inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Voltar para o catálogo
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto mb-12">
        <Link to="/" className="inline-flex items-center gap-3 text-[10px] font-bold text-gray-400 hover:text-gray-800 transition-all mb-14 group tracking-widest uppercase">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          VOLTAR AO CATÁLOGO
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center gap-10 mb-16">
          <div className="bg-white p-6 rounded-sm border border-gray-200 w-28 h-28 flex items-center justify-center shrink-0">
            <img src={model.logo} alt={model.name} className="w-16 h-16 object-contain" />
          </div>
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-gray-50 text-gray-500 text-[9px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest border border-gray-100">
                {model.provider}
              </span>
              <span className={`text-[9px] font-bold px-3 py-1 rounded-sm uppercase tracking-widest border ${
                model.type === 'Open-weight' 
                  ? 'bg-green-50 text-green-700 border-green-100' 
                  : 'bg-blue-50 text-blue-700 border-blue-100'
              }`}>
                {model.type}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 tracking-tighter mb-6 leading-tight">
              {model.name}
            </h1>
            <div className="flex flex-wrap gap-6 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2"><CreditCard className="w-3 h-3 text-blue-400"/> Assinatura: <span className="text-gray-800">{model.subscription}</span></div>
              <div className="flex items-center gap-2"><Target className="w-3 h-3 text-gray-400"/> Status BR: <span className="text-gray-800">{model.accessBR}</span></div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-10">
            {/* Visão Geral */}
            <section className="bg-white rounded-sm p-8 md:p-10 border border-gray-200">
              <h2 className="text-xs font-bold text-gray-400 mb-8 flex items-center gap-3 uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                Visão Geral e Evolução
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {model.overview}
              </p>
            </section>

            {/* Especificações Rápidas */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-sm border border-gray-200 group hover:border-blue-200 transition-colors">
                <Sparkles className="w-6 h-6 text-blue-400 mb-6" />
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Contexto Máximo</p>
                <p className="text-2xl font-black text-gray-800 tracking-tight">{model.contextMax}</p>
              </div>
              <div className="bg-white p-8 rounded-sm border border-gray-200 group hover:border-blue-200 transition-colors">
                <Cpu className="w-6 h-6 text-blue-400 mb-6" />
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">Custo API (MTok)</p>
                <p className="text-2xl font-black text-gray-800 tracking-tight">{model.apiCost}</p>
              </div>
            </div>

            {/* Casos de Uso */}
            <section className="bg-white rounded-sm p-8 md:p-10 border border-gray-200">
              <h2 className="text-xs font-bold text-gray-400 mb-8 flex items-center gap-3 uppercase tracking-widest">
                <Briefcase className="w-4 h-4" />
                Casos de Uso Científico
              </h2>
              <div className="grid gap-4">
                {model.bestSuites.map((suite, index) => (
                  <div key={index} className="bg-gray-50 p-5 rounded-sm border border-gray-100 flex flex-col gap-1 hover:border-blue-100 transition-colors">
                    <span className="text-blue-700 font-bold text-xs uppercase tracking-wider">{suite.task}</span>
                    <span className="text-gray-600 text-sm">{suite.reason}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="bg-white rounded-sm p-8 md:p-10 border border-gray-200">
              <h2 className="text-xs font-bold text-gray-400 mb-8 flex items-center gap-3 uppercase tracking-widest">
                <Zap className="w-4 h-4" />
                Destaques Arquiteturais
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {model.skills.map((skill, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-sm text-gray-700 text-sm border border-gray-100 flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-300 shrink-0" />
                    <span className="tracking-tight font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Potencial Máximo */}
            <section className="bg-blue-50/30 rounded-sm p-10 md:p-12 border border-blue-100 relative overflow-hidden">
              <h2 className="text-[10px] font-bold text-blue-700/50 mb-6 uppercase tracking-widest">
                Potencial Máximo (State-of-the-Art)
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed font-medium italic">
                "{model.maxPotential}"
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-sm p-8 border border-gray-200">
              <h2 className="text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">Vantagens (Prós)</h2>
              <ul className="space-y-4">
                {model.pros.map((pro, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-600 text-xs leading-relaxed font-medium">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-sm p-8 border border-gray-200">
              <h2 className="text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">Limitações (Contras)</h2>
              <ul className="space-y-3">
                {model.cons.map((con, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-400 text-[10px] font-medium leading-relaxed">
                    <div className="w-1 h-1 rounded-full bg-red-300 mt-1.5 shrink-0" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-sm p-8 border border-gray-200">
              <h2 className="text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">Referências Oficiais</h2>
              <ul className="space-y-3">
                {model.references.map((ref, index) => (
                  <li key={index}>
                    <a 
                      href={ref} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between bg-gray-50 p-3 rounded-sm border border-gray-100 hover:border-blue-200 transition-all"
                    >
                      <span className="text-gray-700 font-bold text-[10px] truncate max-w-[150px]">{new URL(ref).hostname}</span>
                      <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
