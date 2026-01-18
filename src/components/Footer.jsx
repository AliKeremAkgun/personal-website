import {
  FaTwitter,
  FaGithub,
  FaAt,
  FaInstagram,
} from "react-icons/fa";

function Footer({ isDark, language }) {
  return (
    <footer
      className={`
        py-20
        ${isDark ? "bg-gray-900 text-white" : "bg-white text-black"}
      `}
    >
      <div className="max-w-3xl mx-auto text-center px-6">
        
        {/* Title */}
        <h2
          className={`
            text-4xl font-bold mb-6
            ${isDark ? "text-[#CBF281]" : "text-indigo-600"}
          `}
        >
          {language === "en"
            ? "Send me a message!"
            : "Bana bir mesaj gönder!"}
        </h2>

        {/* Subtitle */}
        <p
          className={`
            mb-6
            ${isDark ? "text-gray-300" : "text-gray-700"}
          `}
        >
          {language === "en"
            ? "Got a question or proposal, or just want to say hello? Go ahead."
            : "Bir sorunuz, teklifiniz mi var ya da sadece merhaba mı demek istiyorsunuz?"}
        </p>

        {/* Email */}
        <a
          href="mailto:almilasucode@gmail.com"
          className={`
            underline block mb-8
            ${isDark ? "text-[#CBF281]" : "text-indigo-600"}
          `}
        >
          almilasucode@gmail.com
        </a>

        {/* Social Icons */}
        <div
          className={`
            flex justify-center gap-8 text-2xl
            ${isDark ? "text-[#CBF281]" : "text-indigo-600"}
          `}
        >
          <a href="#" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="#" aria-label="Github">
            <FaGithub />
          </a>
          <a href="#" aria-label="Email">
            <FaAt />
          </a>
          <a href="#" aria-label="Instagram">
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;