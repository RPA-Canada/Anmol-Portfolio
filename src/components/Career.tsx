import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Automation Consultant</h4>
                <h5>Tata Consultancy Services</h5>
              </div>
              <h3>2018-2020</h3>
            </div>
            <p>
              Implemented automation projects for Bayer healthcare, improving operational efficiency by 30%. Gathered business requirements, documented BRD & Process Definition Documents, and created RPA workflows with UiPath and Power Automate.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Consultant</h4>
                <h5>Speridian Technologies</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Driving digital transformation across enterprise and public-sector programs. Leading conversational AI solutions, agentic automation pilots, and the largest service management implementation in company history. Achieved $1M+ cost savings and recognized as Global Most Valuable Performer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
