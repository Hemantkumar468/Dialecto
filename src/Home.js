import { languageContext } from './languageContext';
import { useContext } from 'react';

const content = {
  English:
    'The cat sat lazily on the windowsill, basking in the warm sunshine and occasionally twitching its tail.',
  Hindi:
    'बिल्ली खिड़की पर आलस्य से बैठी थी, गर्म धूप का आनंद ले रही थी और कभी-कभी अपनी पूंछ को हिला रही थी।',
  Marathi:
    'मांजर खिडकीवर आळशीपणे बसले, उबदार सूर्यप्रकाशात आनंद घेत होते आणि अधूनमधून शेपटी हलवत होते.',
};

export const Home = () => {
  const { language, setLanguage } = useContext(languageContext);

  return (
    <div>
      <div className="language-container">
        {Object.keys(content).map((languageOption) => (
          <span key={languageOption} onClick={() => setLanguage(languageOption)}>
            {languageOption}
          </span>
        ))}
      </div>
      <p>{content[language]}</p>
    </div>
  );
};
