import './styles.css';
import { useState } from 'react';
import { Navbar } from './Navbar';
import { Home } from './Home';
import { themeContext } from './themeContext.js';
import { languageContext } from './languageContext.js';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('English');

  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      <languageContext.Provider value={{ language, setLanguage }}>
        <div className={`App ${theme}`}>
          <Navbar />
          <Home />
        </div>
      </languageContext.Provider>
    </themeContext.Provider>
  );
}
