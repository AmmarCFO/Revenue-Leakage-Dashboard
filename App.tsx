
import React, { useState, useEffect } from 'react';
import App_en from './App_en';
import App_ar from './App_ar';
import { PORTFOLIO_STATS } from './constants';
import { PortfolioStats } from './types';

const App: React.FC = () => {
  const [language, setLanguage] = useState('en');
  // We keep the state in case we want to add data handling later, but for now it's just static constants
  const [portfolioData] = useState<PortfolioStats>(PORTFOLIO_STATS);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      document.body.classList.add('font-cairo');
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      document.body.classList.remove('font-cairo');
    }
  }, [language]);

  return language === 'en' ? (
    <App_en 
        onToggleLanguage={toggleLanguage} 
        portfolioData={portfolioData}
    />
  ) : (
    <App_ar 
        onToggleLanguage={toggleLanguage} 
        portfolioData={portfolioData}
    />
  );
};

export default App;
