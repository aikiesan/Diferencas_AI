import { Layout } from '../components/Layout';
import { 
  Box, 
  Cpu, 
  ExternalLink, 
  CheckCircle2, 
  Zap, 
  Globe, 
  Database, 
  Code2, 
  Search, 
  Image as ImageIcon,
  Video,
  Layers,
  Terminal,
  Server
} from 'lucide-react';

export const Ecosystem = () => {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-6">
            <Layers className="w-4 h-4" />
            <span>Mapeamento de Ecossistemas (2025–2026)</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 tracking-tighter">
            🛠️ Ferramentas e Skills por Ecossistema
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Guia técnico detalhado dos principais ecossistemas de IA, focado em usos práticos para pesquisadores, cientistas e desenvolvedores acadêmicos.
          </p>
        </div>

        {/* Google Ecosystem */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 flex items-center justify-center rounded-sm">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">Ecossistema Google</h2>
          </div>

          <div className="grid gap-8">
            {/* NotebookLM */}
            <div className="bg-white border border-gray-200 rounded-sm p-8 group transition-colors hover:border-blue-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">NotebookLM</h3>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-gray-50 border border-gray-100 text-gray-500 uppercase tracking-widest rounded-sm">Síntese Documental</span>
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-green-50 border border-green-100 text-green-700 uppercase tracking-widest rounded-sm">Gratuito</span>
                  </div>
                </div>
                <a href="https://notebooklm.google.com" target="_blank" rel="noopener" className="text-gray-400 hover:text-blue-500"><ExternalLink className="w-5 h-5" /></a>
              </div>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                A ferramenta mais poderosa para pesquisadores. Opera estritamente dentro das fontes carregadas, eliminando alucinações e tornando as respostas auditáveis.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 border border-gray-100 rounded-sm">
                  <span className="text-blue-700 font-bold text-[10px] uppercase block mb-2 tracking-wider">Audio Overview</span>
                  <p className="text-gray-500 text-xs">Podcast com 2 apresentadores discutindo suas fontes. Ideal para revisão literatura em trânsito.</p>
                </div>
                <div className="bg-gray-50 p-4 border border-gray-100 rounded-sm">
                  <span className="text-blue-700 font-bold text-[10px] uppercase block mb-2 tracking-wider">Infographic Gen</span>
                  <p className="text-gray-500 text-xs">Powered by Nano Banana Pro. Gera visuais profissionais diretamente dos dados da pesquisa.</p>
                </div>
              </div>
              <ul className="space-y-2">
                {['Extração de Data Tables para Sheets', 'Mind Maps de revisão bibliográfica', 'Deep Research Integration'].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-gray-600 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-blue-200 transition-colors">
                <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-500" /> Google AI Studio
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">Ambiente gratuito para explorar Gemini 3 Pro via API. Playground completo para testes de prompts e Code Execution (Python sandbox).</p>
                <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest border-t border-gray-100 pt-4">Free with Rate Limits</div>
              </div>
              <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-blue-200 transition-colors">
                <h3 className="text-sm font-black text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Server className="w-4 h-4 text-blue-500" /> Google Vertex AI
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">Plataforma Enterprise MLOps. Integração com BigQuery e Google Earth Engine para geotecnologias acadêmicas via FAPESP/UNICAMP.</p>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100 pt-4">Pay-per-use / Enterprise</div>
              </div>
            </div>
          </div>
        </section>

        {/* Anthropic Ecosystem */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 bg-orange-50 border border-orange-100 flex items-center justify-center rounded-sm">
              <Cpu className="w-6 h-6 text-orange-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">Ecossistema Anthropic</h2>
          </div>

          <div className="grid gap-8">
            {/* Claude Code */}
            <div className="bg-white border border-gray-200 rounded-sm p-8 group transition-colors hover:border-orange-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Claude Code (CLI)</h3>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-orange-50 border border-orange-100 text-orange-700 uppercase tracking-widest rounded-sm">Software Autônomo</span>
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-gray-50 border border-gray-100 text-gray-500 uppercase tracking-widest rounded-sm">SWE-bench: 74.5%</span>
                  </div>
                </div>
                <Terminal className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Agente autônomo mais avançado de 2026. Opera como uma CLI com acesso total ao repositório local: escreve código, executa testes e faz commits de forma independente.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {['Refatoração Autônoma', 'Debug de Testes', 'MCP Tool Search'].map((cap, i) => (
                  <div key={i} className="bg-gray-50 px-3 py-2 border border-gray-100 text-[10px] font-bold text-gray-600 uppercase tracking-wider text-center">{cap}</div>
                ))}
              </div>
              <p className="text-xs text-gray-500 font-medium italic">Ideal para manter pipelines geoespaciais e scripts científicos complexos.</p>
            </div>

            {/* MCP */}
            <div className="bg-white border border-gray-200 rounded-sm p-8 group transition-colors hover:border-orange-200">
              <h3 className="text-lg font-black text-gray-800 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Box className="w-5 h-5 text-orange-500" /> Model Context Protocol (MCP)
              </h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Protocolo aberto que permite ao Claude conectar-se a ferramentas externas (PostgreSQL, GitHub, Drive) de forma segura. Padrão adotado por toda a indústria em 2026.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Database className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600 leading-relaxed font-medium"><strong>PostgreSQL MCP:</strong> Consultas diretas a bancos PostGIS via linguagem natural.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600 leading-relaxed font-medium"><strong>Brave Search MCP:</strong> Navegação web em tempo real com fontes atualizadas.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OpenAI Ecosystem */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 bg-green-50 border border-green-100 flex items-center justify-center rounded-sm">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">Ecossistema OpenAI</h2>
          </div>

          <div className="grid gap-8">
            {/* Deep Research */}
            <div className="bg-white border border-gray-200 rounded-sm p-8 group transition-colors hover:border-green-200">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">ChatGPT Deep Research</h3>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-green-50 border border-green-100 text-green-700 uppercase tracking-widest rounded-sm">Agente Bibliográfico</span>
                    <span className="text-[9px] font-bold px-2 py-0.5 bg-gray-50 border border-gray-100 text-gray-500 uppercase tracking-widest rounded-sm">Síntese Autônoma</span>
                  </div>
                </div>
                <Search className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                Ferramenta mais impactante para levantamento inicial. Dado um tema, realiza dezenas de buscas autônomas, sintetiza resultados e entrega um relatório estruturado em 15 minutos.
              </p>
              <div className="bg-green-50/50 p-4 border border-green-100 rounded-sm mb-6">
                <p className="text-[11px] font-bold text-green-800 leading-relaxed">
                  "Estado da arte em biogás de vinhaça no Brasil, 2020–2026"
                </p>
                <div className="mt-2 text-[9px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-green-600 animate-pulse" /> Executando 35 buscas web...
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-green-200 transition-colors">
                <h3 className="text-[10px] font-black text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-green-500" /> DALL·E 3
                </h3>
                <p className="text-gray-500 text-[11px] leading-relaxed">Geração de diagramas conceituais e figuras para artigos acadêmicos.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-green-200 transition-colors">
                <h3 className="text-[10px] font-black text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Video className="w-4 h-4 text-green-500" /> Sora 2
                </h3>
                <p className="text-gray-500 text-[11px] leading-relaxed">Vídeos explicativos e animações de fenômenos científicos para divulgação.</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-green-200 transition-colors">
                <h3 className="text-[10px] font-black text-gray-800 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-green-500" /> Codex Agêntico
                </h3>
                <p className="text-gray-500 text-[11px] leading-relaxed">Sistema multi-agente Always-On para automação de pipelines de dados.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Third Party / Cross-Platform */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-100">
            <div className="w-12 h-12 bg-gray-50 border border-gray-200 flex items-center justify-center rounded-sm">
              <Box className="w-6 h-6 text-gray-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">Terceiros e Open Source</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-blue-200 transition-colors">
              <div className="flex justify-between mb-4">
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Cursor IDE</h3>
                <Code2 className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-gray-500 text-[11px] leading-relaxed mb-4">Melhor IDE para scripts científicos. Integra Claude 4.7, GPT-5 e Gemini 3 Pro no mesmo chat.</p>
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Win/Mac/Linux</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-blue-200 transition-colors">
              <div className="flex justify-between mb-4">
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Perplexity</h3>
                <Search className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-gray-500 text-[11px] leading-relaxed mb-4">Modo Academic focado em Google Scholar e arXiv. Ideal para buscas rápidas com citações verificadas.</p>
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Mobile/Web</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-sm p-6 hover:border-blue-200 transition-colors">
              <div className="flex justify-between mb-4">
                <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">Ollama</h3>
                <Terminal className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-gray-500 text-[11px] leading-relaxed mb-4">Runtime para rodar Qwen 3.7 localmente com uma linha de comando. Privacidade total de dados.</p>
              <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Open Source</div>
            </div>
          </div>
        </section>

        {/* Comparison Table Need */}
        <section className="bg-gray-50 rounded-sm p-10 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-8 text-center tracking-tight">Mapa de Necessidades</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 font-bold text-gray-400 uppercase tracking-widest">Necessidade</th>
                  <th className="py-3 font-bold text-gray-400 uppercase tracking-widest">Ferramenta Recomendada</th>
                  <th className="py-3 font-bold text-gray-400 uppercase tracking-widest">Custo</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 font-medium">
                <tr className="border-b border-gray-100"><td className="py-4">Soberania de dados / Sigilo</td><td className="py-4">Qwen 3.7 (Local via Ollama)</td><td className="py-4 font-bold text-green-600">$0</td></tr>
                <tr className="border-b border-gray-100"><td className="py-4">Revisão de literatura em massa</td><td className="py-4">NotebookLM</td><td className="py-4 font-bold text-green-600">$0</td></tr>
                <tr className="border-b border-gray-100"><td className="py-4">Levantamento bibliográfico web</td><td className="py-4">ChatGPT Deep Research</td><td className="py-4">Plus $20 / Pro $200</td></tr>
                <tr className="border-b border-gray-100"><td className="py-4">Desenvolvimento de Scripts</td><td className="py-4">Claude Code / Cursor Pro</td><td className="py-4">$20/mês</td></tr>
                <tr><td className="py-4">Infográficos Científicos</td><td className="py-4">NotebookLM (Nano Banana Pro)</td><td className="py-4 font-bold text-green-600">$0</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </Layout>
  );
};
