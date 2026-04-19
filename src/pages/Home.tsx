import { ModelCard } from '../components/ModelCard';
import { ComparisonTable } from '../components/ComparisonTable';
import { aiModels } from '../data/models';
import { Layout } from '../components/Layout';
import { Search, BookOpen } from 'lucide-react';
import { useState } from 'react';

export const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModels = aiModels.filter(model => 
    model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    model.provider.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <section className="py-16 md:py-24 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-10">
          <BookOpen className="w-4 h-4" />
          <span>Guia Acadêmico (2025–2026)</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-8 tracking-tighter leading-[1.1]">
          🤖 Catálogo Acadêmico de <br className="hidden md:block"/>
          <span className="font-black">Modelos de IA</span>
        </h1>
        <p className="text-gray-500 text-base md:text-lg mb-12 leading-relaxed max-w-2xl mx-auto">
          Guia técnico, imparcial e detalhado dos principais LLMs disponíveis entre 2025 e 2026. <br className="hidden md:block"/> 
          Foco em uso científico, janelas de contexto massivas e soberania de dados para pesquisadores.
        </p>
        
        <div className="max-w-xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Pesquisar por modelo, empresa ou tecnologia..."
            className="w-full bg-white border border-gray-200 rounded-sm py-4 pl-12 pr-6 text-gray-800 focus:outline-none focus:border-blue-400 transition-all text-base placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      <section className="mb-24 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 px-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight uppercase text-xs opacity-50 mb-2">Comparativo Rápido</h2>
            <p className="text-gray-500 text-sm">Especificações técnicas lado a lado</p>
          </div>
        </div>
        <ComparisonTable models={aiModels} />
      </section>

      <section className="mb-24 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 px-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 tracking-tight uppercase text-xs opacity-50 mb-2">Catálogo Detalhado</h2>
            <p className="text-gray-500 text-sm">Análises profundas de cada arquitetura</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map(model => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
        {filteredModels.length === 0 && (
          <div className="py-20 text-center border border-dashed border-gray-200 rounded-sm">
            <p className="text-gray-400 text-sm italic">Nenhum modelo corresponde aos critérios de pesquisa.</p>
          </div>
        )}
      </section>

      <section id="sobre" className="bg-white rounded-sm p-10 md:p-16 border border-gray-200 max-w-5xl mx-auto relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 tracking-tight">
            Sobre o Projeto
          </h2>
          <div className="space-y-6 text-gray-600 text-base leading-relaxed">
            <p>
              Este catálogo foi desenvolvido como parte de um estudo acadêmico sobre a evolução acelerada da IA Generativa entre 2025 e 2026. Nosso objetivo é oferecer transparência técnica em um mercado saturado de marketing.
            </p>
            <p>
              Acreditamos que a escolha da IA não deve ser baseada apenas em popularidade, mas em métricas científicas: janelas de contexto reais, precisão lógica e, crucialmente, privacidade e soberania de dados.
            </p>
          </div>
          <div className="mt-12 pt-12 border-t border-gray-100 flex flex-wrap justify-center gap-8 opacity-40">
             <span className="font-bold text-gray-400 tracking-widest text-[10px] uppercase">Pesquisa Acadêmica</span>
             <span className="font-bold text-gray-400 tracking-widest text-[10px] uppercase">Soberania Digital</span>
             <span className="font-bold text-gray-400 tracking-widest text-[10px] uppercase">UIA 2026</span>
          </div>
        </div>
      </section>
    </Layout>
  );
};
