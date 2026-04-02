import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);

  const projects = [
    {
      title: "Alberta Securities Commission",
      category: "Test Automation",
      tools: "UiPath, Autopilot AI, Azure CI/CD, Test Manager",
      image: "/images/project-asc.webp (Alberta Securities).png"
    },
    {
      title: "SEDAR+ Data Migration",
      category: "Data Reconciliation",
      tools: "UiPath, SQL, Visio, Python",
      image: "/images/project-sedar.webp (SEDAR+).png"
    },
    {
      title: "Spendsafe App",
      category: "Business Analysis & QA",
      tools: "Jira, Figma, Manual Testing, Agile",
      image: "/images/project-spendsafe.webp (Spendsafe).jfif"
    },
    {
      title: "York Region Digital",
      category: "Account Management",
      tools: "Stakeholder Engagement, Requirements Gathering",
      image: "/images/project-york.webp (York Region).png"
    },
    {
      title: "Bayer Clinical Trials",
      category: "Process Automation",
      tools: "UiPath, Power Automate, Oracle DB",
      image: "/images/project-bayer.webp (Bayer).png"
    },
    {
      title: "Automate with Anmol",
      category: "YouTube Channel",
      tools: "Content Creation, 3k+ Subscribers",
      image: "/images/project-youtube.webp (Your YouTube channel).jpg"
    }
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
