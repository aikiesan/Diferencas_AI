import { Link } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-800 hover:opacity-80 transition-opacity">
          <BrainCircuit className="w-7 h-7 text-blue-400" />
          <span>Catálogo de <span className="font-extrabold">IA</span></span>
        </Link>
        <nav>
          <ul className="flex gap-6 text-sm font-medium text-gray-600">
            <li>
              <Link to="/" className="hover:text-gray-800 transition-colors font-semibold">Modelos</Link>
            </li>
            <li>
              <Link to="/ecossistema" className="hover:text-gray-800 transition-colors font-semibold">Ferramentas</Link>
            </li>
            <li>
              <a href="#sobre" className="hover:text-gray-800 transition-colors">Sobre</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
