import { skillsText } from "../data/skillsText";

// PNG IMAGES
import jsImg from "../assets/skills/javascript.png";
import nodeImg from "../assets/skills/node.png";
import reactImg from "../assets/skills/react.png";
import vscodeImg from "../assets/skills/vscode.png";
import reduxImg from "../assets/skills/redux.png";
import figmaImg from "../assets/skills/figma.png";

export default function Skills({ language }) {
  const text = skillsText[language];

  return (
    <section className="w-full flex justify-center mt-[80px] md:mt-[120px] pb-[120px] md:pb-[160px]">
      {/* MAIN CONTAINER */}
<div className="max-w-[960px] w-full px-6 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-x-[72px]">
        {/* TITLE */}
        <h2
          className="
            text-[48px]
            font-bold
            tracking-[0.01em]
            text-[#4731D3]
          "
        >
          {text.title}
        </h2>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[56px] gap-x-[48px]">
  <Skill image={jsImg} label="JAVASCRIPT" scale={1.5} />
  <Skill image={nodeImg} label="NODE" scale={1.4} />
  <Skill image={reactImg} label="REACT" scale={1.35} />
  <Skill image={vscodeImg} label="VS CODE" scale={1.3} />
  <Skill image={reduxImg} label="REDUX" bgColor="bg-[#764ABC]" scale={1} />
  <Skill image={figmaImg} label="FIGMA" scale={1.35} />
</div>
      </div>
    </section>
  );
}

function Skill({ image, label, bgColor = "bg-white", scale = 1 }) {
  return (
    <div className="flex items-center gap-[32px]">
      <div
        className={`
          w-[120px]
          h-[120px]
          rounded-[6px]
          ${bgColor}
          shadow-[0_12px_32px_rgba(0,0,0,0.10)]
          flex
          items-center
          justify-center
        `}
      >
        <div className="w-[96px] h-[96px] flex items-center justify-center">
          <img
            src={image}
            alt={label}
            style={{ transform: `scale(${scale})` }}
            className="object-contain"
          />
        </div>
      </div>

      <span
        className="
          font-medium
          text-[24px]
          leading-[36px]
          uppercase
          text-[#6B7280]
        "
      >
        {label}
      </span>
    </div>
  );
}