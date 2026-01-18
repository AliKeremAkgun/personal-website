import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero({ isDark, setIsDark, language, setLanguage }) {
  return (
    // Arkaplan rengini isDark'a göre değiştirdik
    <section className={`relative w-full transition-colors duration-300 ${isDark ? "bg-[#252128]" : "bg-[#4731D3]"}`}>

      {/* LANGUAGE SWITCHER */}
      <button
        onClick={() => setLanguage(language === "en" ? "tr" : "en")}
        className={`absolute top-8 right-[38%] text-sm font-bold z-10 transition-colors ${isDark ? "text-[#777777]" : "text-[#CBF281]"}`}
      >
        <span className={isDark ? "text-[#CBF281]" : "text-[#CBF281]"}>
           {language === "en" ? "TÜRKÇE" : "ENGLISH"}
        </span>
        {language === "en" ? "'YE GEÇ" : " SWITCH"}
      </button>

      {/* RIGHT DECORATION (Yeşil Alan) */}
      <div className={`absolute right-0 top-0 h-full w-[35%] transition-colors duration-300 ${isDark ? "bg-[#1A210B]" : "bg-[#CBF281]"}`}>
        {/* DARK MODE TOGGLE */}
        <div className="absolute top-8 left-8 flex items-center gap-3 z-10">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`relative w-12 h-6 rounded-full transition-colors ${isDark ? "bg-[#3A3A3A]" : "bg-[#6B6B6B]"}`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300
                ${isDark ? "left-7 bg-[#FFE86E]" : "left-1 bg-[#FFE86E]"}
              `}
            />
          </button>
          <span className={`text-sm font-bold transition-colors ${isDark ? "text-[#D9D9D9]" : "text-[#3730A3]"}`}>
            {isDark ? "LIGHT MODE" : "DARK MODE"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative max-w-[1200px] w-full mx-auto px-6 py-[120px] grid grid-cols-1 md:grid-cols-2 items-center">
        {/* LEFT */}
        <div>
          <h1 className={`text-[56px] leading-[64px] font-bold transition-colors ${isDark ? "text-[#CBF281]" : "text-[#CBF281]"}`}>
            {language === "en"
              ? "I am a Frontend Developer..."
              : "Frontend Geliştiricisiyim..."}
          </h1>

          <p className={`mt-6 max-w-[420px] transition-colors ${isDark ? "text-white" : "text-white"}`}>
            {language === "en"
              ? "who likes to craft solid and scalable frontend products"
              : "ölçeklenebilir ve sağlam arayüzler geliştirmeyi severim"}
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${isDark ? "bg-[#383838] text-white border border-white" : "bg-white text-[#3730A3]"}`}
            >
              <FaGithub /> Github
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${isDark ? "bg-[#383838] text-white border border-white" : "bg-white text-[#3730A3]"}`}
            >
              <FaLinkedin /> Linkedin
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-start">
          <img
            src="https://picsum.photos/400/420"
            alt="Hero"
            className="rounded-2xl shadow-2xl md:translate-x-[60px] w-full max-w-[400px]"
          />
        </div>
      </div>
    </section>
  );
}