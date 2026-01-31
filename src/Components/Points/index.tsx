import Odometer from "react-odometerjs";
import "odometer/themes/odometer-theme-default.css";
import { useEffect, useRef, useState } from "react";
import { FaMedal, FaCode, FaRocket } from "react-icons/fa";

import "./Points.css";

const Points = () => {
  const [startCount, setStartCount] = useState(false);
  const [experience, setExperience] = useState(0);
  const [projects, setProjects] = useState(0);
  const [technologies, setTechnologies] = useState(0);

  const pointsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startCount) {
          setStartCount(true);
          setTimeout(() => setExperience(3.9), 200);
          setTimeout(() => setProjects(15), 400);
          setTimeout(() => setTechnologies(10), 1000);
        }
      },
      { threshold: 0.3 }
    );

    if (pointsRef.current) {
      observer.observe(pointsRef.current);
    }

    return () => {
      if (pointsRef.current) {
        observer.unobserve(pointsRef.current);
      }
    };
  }, [startCount]);

  const stats = [
    {
      value: experience,
      label: "Years",
      icon: <FaMedal />,
      suffix: "+",
      description: "At Soopertech Software Solutions"
    },
    {
      value: projects,
      label: "Projects",
      icon: <FaRocket />,
      suffix: "+",
      description: "Websites & Gaming Applications"
    },
    {
      value: technologies,
      label: "Technologies",
      icon: <FaCode />,
      suffix: "+",
      description: "Mastered & Implemented"
    }
  ];

  return (
    <div className="stats-section" ref={pointsRef}>
      <div className="stats-container">
        <div className="experience-summary">
          {stats.map((stat, index) => (
            <div className="summary-card" key={index}>
              <div className="spotlight points_sec_spotlight" />
              <div className="summary-icon">
                {stat.icon}
              </div>
              <div className="summary-content">
                <h3>
                  <Odometer
                    value={stat.value}
                    className="odometer-number"
                  />
                  <span className="stat-suffix">{stat.suffix}</span>
                  {stat.label}
                </h3>
                <p>{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Points;