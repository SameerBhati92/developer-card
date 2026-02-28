import React from "react";
import ReactDom from "react-dom/client";
import "../src/index.css";

const skills = [
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "HTML + CSS",
    level: "advanced",
    color: "#25ef3d",
  },
  {
    skill: "Angular",
    level: "advanced",
    color: "#d96935",
  },
  {
    skill: "React",
    level: "Intermediate",
    color: "#d93579",
  },
  {
    skill: "Node JS",
    level: "Biggener",
    color: "#d6d935",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div>
      <img className="photo" src="sam-img.jpg" alt="my-image" />
    </div>
  );
}

function Intro() {
  return (
    <div className="data">
      <p className="dev-name">Sameer Bhati</p>
      <p>
        I am a Front-end developer and love to work with Angular and React.
        Javascript is the most essential language that I learned and using since
        then. I have around 7 years of experience and currently working on a
        contract position at Apple.
      </p>
    </div>
  );
}

function SkillList(props) {
  return (
    <div className="skill-list">
      {skills.map((skills) => (
        <Skill
          skillName={skills.skill}
          skillColor={skills.color}
          skillEmoji={skills.level}
        />
      ))}
      {/* <Skill skill="React" emoji="💪" color="blue" />
      <Skill skill="HTML+CSS" emoji="💪" color="orange" />
      <Skill skill="JavaScript" emoji="💪" color="yellow" />
      <Skill skill="Svelte" emoji="👶" color="orangered" /> */}
    </div>
  );
}

function Skill({ skillName, skillColor, skillEmoji }) {
  return (
    <div className="skill" style={{ backgroundColor: skillColor }}>
      <span>{skillName}</span>
      <span>
        {skillEmoji === "advanced"
          ? "💪🏻"
          : skillEmoji === "Intermediate"
            ? "👍🏻"
            : "👶🏻"}
      </span>
    </div>
  );
}

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<App />);
