
import { projectsText } from "../data/projectsText";

function Projects({ language, isDark }) {
  const text = projectsText[language];

  return (
    <section className={`${isDark ? "bg-gray-800" : "bg-[#CBF281]"} py-20`}>
      <div className="max-w-5xl mx-auto px-6">
        
        <h2
          className={`text-4xl font-bold mb-12 ${
            isDark ? "text-[#CBF281]" : "text-indigo-700"
          }`}
        >
          {text.title}
        </h2>

        <div className="flex flex-col gap-10">
          {text.items.map((project) => (
            <div
              key={project.id}
              className={`rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-8 items-center
                ${isDark ? "bg-gray-900 text-white" : "bg-white"}`}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-w-[420px] h-auto object-cover rounded-xl"
              />

              {/* Content */}
              <div>
                <h3
                  className={`text-2xl font-semibold mb-4 ${
                    isDark ? "text-[#CBF281]" : "text-indigo-700"
                  }`}
                >
                  {project.title}
                </h3>

                <p className={isDark ? "text-gray-300 mb-6" : "text-gray-600 mb-6"}>
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex gap-3 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1 bg-indigo-600 text-white text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div
                  className={`flex gap-6 font-medium ${
                    isDark ? "text-[#CBF281]" : "text-indigo-700"
                  }`}
                >
                  <a href="#" className="underline">
                    {text.view}
                  </a>
                  <a href="#" className="underline">
                    {text.github}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
      
    </section>
    
  );
}

export default Projects;