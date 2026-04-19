export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-gray-800 font-bold text-lg mb-3 tracking-tight">Catálogo Acadêmico de IA</h3>
            <p className="text-gray-500 text-sm max-w-md leading-relaxed">
              Guia técnico, imparcial e detalhado dos principais LLMs disponíveis entre 2025 e 2026, com foco em uso científico e acadêmico.
            </p>
          </div>
          <div className="text-right text-gray-500 text-sm">
            <p>© 2026 Desenvolvido para fins educacionais.</p>
            <p className="mt-1 font-medium text-gray-400">Versão 1.0 | Projeto de UIA</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
