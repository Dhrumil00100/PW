import { useEffect, useRef } from "react";
import "./styles/Career.css";
import { config } from "../config";
import { LuGraduationCap, LuCode, LuBot, LuRocket, LuGlobe, LuAward, LuBriefcase } from "react-icons/lu";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "education": return <LuGraduationCap />;
    case "development": return <LuCode />;
    case "ai": return <LuBot />;
    case "rocket": return <LuRocket />;
    case "vision": return <LuGlobe />;
    default: return <LuCode />;
  }
};

const Career = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll progress for the timeline line (rAF-throttled)
    let ticking = false;
    const updateTimeline = () => {
      ticking = false;
      if (timelineRef.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const startScroll = windowHeight / 1.5;
        const scrolled = startScroll - rect.top;
        let progress = (scrolled / rect.height) * 100;
        progress = Math.max(0, Math.min(100, progress));
        timelineRef.current.style.height = `${progress}%`;
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateTimeline);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTimeline();

    // Intersection Observer for milestones fade + slide up
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    const elements = document.querySelectorAll(".milestone-card");
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div className="career-section" id="journey">
      <div className="career-container">
        <h2>
          Journey Through <span>Technology</span>
        </h2>
        
        <div className="roadmap-container" ref={containerRef}>
          <div className="roadmap-timeline">
            <div className="roadmap-line-bg"></div>
            <div className="roadmap-line-progress" ref={timelineRef}>
              <div className="roadmap-glow-dot"></div>
            </div>
          </div>
          
          <div className="roadmap-milestones">
            {config.experiences.map((exp: any, index: number) => (
              <div key={index} className={`milestone-wrapper ${index % 2 === 0 ? "left" : "right"}`}>
                <div className="milestone-dot">
                  <div className="milestone-icon">{getIcon(exp.icon)}</div>
                </div>
                <div className="milestone-card" onMouseMove={handleCardMouseMove}>
                  <div className="milestone-stage">{exp.stage}</div>
                  <h3 className="milestone-title">{exp.title}</h3>
                  <p className="milestone-desc">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training & Internship Experience */}
        {config.internships && config.internships.length > 0 && (
          <div className="certifications-block internships-block">
            <h3 className="certifications-heading">
              Training &amp; <span>Internship Experience</span>
            </h3>
            <div className="certifications-grid">
              {config.internships.map((intern, idx) => (
                <div className="cert-card internship-card" key={idx}>
                  <div className="cert-card-top">
                    <div className="cert-icon-badge">
                      <LuBriefcase />
                    </div>
                    <div className="cert-meta">
                      <span className="cert-issuer">{intern.company} · {intern.location}</span>
                      <span className="cert-date">{intern.duration}</span>
                    </div>
                  </div>
                  <h4 className="cert-title">{intern.title}</h4>
                  <p className="cert-desc">{intern.description}</p>
                  <ul className="intern-highlights">
                    {intern.highlights.map((item, hIdx) => (
                      <li key={hIdx}>{item}</li>
                    ))}
                  </ul>
                  <div className="cert-footer">
                    <div className="cert-tags">
                      {intern.skills.map((skill, sIdx) => (
                        <span className="cert-tag" key={sIdx}>{skill}</span>
                      ))}
                    </div>
                    <span className="cert-code">Mentor: {intern.mentor} · Certified: {intern.certifiedDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Virtual Experience & Certifications */}
        {config.certifications && config.certifications.length > 0 && (
          <div className="certifications-block">
            <h3 className="certifications-heading">
              Virtual Experience &amp; <span>Certifications</span>
            </h3>
            <div className="certifications-grid">
              {config.certifications.map((cert, idx) => (
                <div className="cert-card" key={idx}>
                  <div className="cert-card-top">
                    <div className="cert-icon-badge">
                      <LuAward />
                    </div>
                    <div className="cert-meta">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-date">{cert.date}</span>
                    </div>
                  </div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-desc">{cert.description}</p>
                  <div className="cert-footer">
                    <div className="cert-tags">
                      {cert.skills.map((skill, sIdx) => (
                        <span className="cert-tag" key={sIdx}>{skill}</span>
                      ))}
                    </div>
                    <span className="cert-code">Verification: {cert.verification}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Career;
