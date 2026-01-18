import { useLocalStorage } from "./hooks/useLocalStorage";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import ApiTest from "./components/ApiTest";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [isDark, setIsDark] = useLocalStorage("darkMode", false);
  const [language, setLanguage] = useLocalStorage("language", "en");

  return (
    <div className={isDark ? "bg-gray-900 text-white" : "bg-white text-black"}>
      <Header />

      <Hero
        isDark={isDark}
        setIsDark={setIsDark}
        language={language}
        setLanguage={setLanguage}
      />

      <Skills isDark={isDark} language={language} />
      <Profile isDark={isDark} language={language} />
      <Projects isDark={isDark} language={language} />
      <ApiTest />
      <Footer isDark={isDark} language={language} />
    </div>
  );
}

export default App;