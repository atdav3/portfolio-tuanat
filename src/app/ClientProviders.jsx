'use client';

import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from '../contexts/LanguageContext';
import ChatbotWidget from '../components/ChatbotWidget';

export default function ClientProviders({ children }) {
  return (
    <LanguageProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        {children}
        <ChatbotWidget />
      </ThemeProvider>
    </LanguageProvider>
  );
}
