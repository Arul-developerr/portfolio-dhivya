import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { RouteCurtain } from '../motion/RouteCurtain';
import { MonogramIntro } from '../brand/MonogramIntro';
import { PortfolioAssistant } from '../assistant/PortfolioAssistant';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-main text-ink-main">
      <MonogramIntro />
      <RouteCurtain />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <PortfolioAssistant />
    </div>
  );
}
