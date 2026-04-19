import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface Props {
  children: ReactNode;
}

export const Layout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-blue-50 selection:text-blue-900">
      <Header />
      <main className="container mx-auto px-4 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};
