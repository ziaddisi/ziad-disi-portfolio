
import { useState } from 'react';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

import Home from './pages/Home/Home';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Experience from './pages/Experience/Experience';
import Education from './pages/Education/Education';
import Contact from './pages/Contact/Contact';

import './App.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('dark');

  const toggleLanguage = () => {
    setLanguage((previousLanguage) =>
      previousLanguage === 'en' ? 'ar' : 'en'
    );
  };

  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === 'dark' ? 'light' : 'dark'
    );
  };

  return (
    <div
      className={`app ${theme}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <Navbar
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Home language={language} />
        <About language={language} />
        <Skills language={language} />
        <Projects language={language} />
        <Experience language={language} />
        <Education language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
    </div>
  );
}

export default App;
