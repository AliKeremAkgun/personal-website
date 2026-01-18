import { profileData } from "../data/profile";
import { profileText } from "../data/profile";

function Profile({ language, isDark }) {
  const text = profileText[language];

  return (
    <section className={`${isDark ? "bg-gray-900" : "bg-[#4731D3]"} py-20`}>
      <div className="max-w-[960px] mx-auto px-6">

        <h2 className="text-4xl font-bold text-lime-300 mb-12">
          {text.title}
        </h2>

        <div className="grid md:grid-cols-3 gap-[30px] items-start">
          
          {/* Basic Info */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              {text.basicInfo}
            </h3>

            <ul className="space-y-4">
              {profileData.basicInfo.map((item, index) => (
                <li key={index} className="flex gap-2 text-white">
                  <span className="font-semibold min-w-[140px]">
                    {text.labels[item.label]}
                  </span>
                  <span className="opacity-90">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src="https://picsum.photos/240/290"
              alt="Profile"
              className="rounded-xl object-cover"
            />
          </div>

          {/* About */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              {text.aboutMe}
            </h3>

            <div className="space-y-4 text-white opacity-90">
              {profileData.about.map((item, index) => (
                <p key={index}>
                  {text.about[item]}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Profile;