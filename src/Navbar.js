import { themeContext } from './themeContext.js';
import { languageContext } from './languageContext.js';
import { useContext } from 'react';

export const Navbar = () => {
  const { theme, setTheme } = useContext(themeContext);
  const { language } = useContext(languageContext);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="navbar">
      <span>Dialecto</span>
      <div className="right">
        <button onClick={toggleTheme}>{theme} theme</button>
        <span>{language}</span>
      </div>
    </div>
  );
};
