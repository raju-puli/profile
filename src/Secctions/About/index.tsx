/* ===================== Imports ===================== */
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";

import { me } from "../../assets";
import Window from "../../assets/Window";
import Grid from "../../assets/Grid";
import GridWireframe from "../../assets/GridWireFrame";
import CardUi from "../../assets/CardUi";

import CodeBlock from "../../Components/CodeBlock";
import { techStack } from "../../source";

import "./About.css";
import { FaGraduationCap } from "react-icons/fa";

/* ===================== GSAP Setup ===================== */
gsap.registerPlugin(ScrollTrigger);

/* ===================== Code Snippet ===================== */
const code = `
const developer = {
  name: "Puli Raju",
  role: "Frontend & Game Developer",
  hobby: () => {
    // eat();
    // sleep();
    // code();
    // repeat();
  }
};
`;

/* ===================== Component ===================== */
const About = () => {
    const containerRef = useRef(null);
    const educationRef = useRef(null);

    /* ===================== Animations ===================== */
    useGSAP(
        () => {
            // Section fade animation
            gsap.from(".box", {
                opacity: 0,
                y: 30,
                stagger: 0.4,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "20% bottom",
                    end: "bottom top",
                },
            });

            // Education cards animation
            gsap.from(".education-item", {
                opacity: 1,
                y: 20,
                duration: 0.8,
                stagger: 0.3,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: educationRef.current,
                    start: "top 85%",
                },
            });
        },
        { scope: containerRef }
    );

    /* ===================== JSX ===================== */
    return (
        <section id="about" ref={containerRef}>
            <div className="container grid">

                {/* ===== Profile Section ===== */}
                <div className="box self__start">
                    <div className="spotlight_1 spotlight-pink" style={{ top: '-100px', left: '-100px' }} />

                    <div className="cluster">
                        <div className="flex user">
                            <div className="profile">
                                <img src={me} alt="Puli Raju" />
                            </div>

                            <div className="details">
                                <h4>Puli Raju 🇮🇳</h4>
                                <p className="text__muted">
                                    Frontend Engineer & Game Developer
                                </p>
                            </div>
                        </div>

                        <h2 className="sub__title">
                            A <span className="primary">Passionate</span> Developer
                        </h2>

                        {/* <p className="description">
                            I build fast, scalable web and game applications by blending
                            clean architecture with thoughtful UI design.
                            I enjoy solving complex problems and delivering
                            high-impact digital experiences.
                        </p> */}
                        <p className="description">
                            Focused on clean code, performance, and user experience
                            {/* Building scalable apps with clean code & smart UI */}
                            {/* Crafting fast, scalable web & game experiences
                            Clean architecture. Powerful experiences.
                            Turning complex ideas into smooth digital products
                            Scalable apps. Thoughtful UI. Real impact */}
                        </p>
                    </div>

                    <Window className="kit window" color="var(--color-primary-light)" />
                </div>

                {/* ===== Code + Motivation ===== */}
                <div className="col-2 box">
                    <div className="spotlight_1" style={{ top: '-100px', right: '-100px' }} />

                    <div className="flex row cluster">
                        {/* <CodeBlock code={code} language="javascript" /> */}

                        <div className="my__drive">
                            <h2 className="sub__title">
                                What <span className="primary">Drives Me</span>
                            </h2>
                            <p className="description">
                                I combine creativity with engineering to build immersive,
                                performant interfaces. From landing pages to real-time games,
                                I focus on usability, scalability, and smooth interactions.
                            </p>
                        </div>


                        <div className="code-window">
                            <div className="code-bar">
                                <div className="code-dot r"></div>
                                <div className="code-dot y"></div>
                                <div className="code-dot g"></div>

                                <span
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "11px",
                                        color: "var(--text-dim)",
                                        marginLeft: "8px",
                                    }}
                                >
                                    developer.js
                                </span>
                            </div>

                            <div className="code-body">
                                <span className="c-kw">const</span>{" "}
                                <span className="c-obj">developer</span> = {"{"}
                                <br />

                                &nbsp;&nbsp;
                                <span className="c-fn">name</span>:{" "}
                                <span className="c-str">"Puli Raju"</span>,
                                <br />

                                &nbsp;&nbsp;
                                <span className="c-fn">role</span>:{" "}
                                <span className="c-str">"Frontend & Game Dev"</span>,
                                <br />

                                &nbsp;&nbsp;
                                <span className="c-fn">hobby</span>: () =&gt; {"{"}
                                <br />

                                &nbsp;&nbsp;&nbsp;&nbsp;
                                <span className="c-cmt">// eat(); sleep();</span>
                                <br />

                                &nbsp;&nbsp;&nbsp;&nbsp;
                                <span className="c-cmt">// code(); repeat();</span>
                                <br />

                                &nbsp;&nbsp;{"}"}
                                <br />

                                {"}"}
                            </div>
                        </div>
                    </div>

                    <GridWireframe
                        className="kit grid__wireframe"
                        width="90%"
                        color="var(--color-primary-light)"
                    />
                </div>

                {/* ===== Tech Stack ===== */}
                <div className="col-2 box">
                    <div className="spotlight_1" style={{ top: '-100px', left: '-100px' }} />
                    <div className="cluster">
                        <div className="column">
                            <h2 className="sub__title">
                                My <span className="primary">Tech Stack</span>
                            </h2>
                            <p className="description">
                                Technologies I use to build high-performance web and game applications.
                            </p>
                        </div>

                        <div className="column stacks__container">
                            {techStack.map((stack, index) => (
                                <div key={index} className="flex__center btn stack">
                                    {stack.icon}
                                    {stack.name}
                                </div>
                            ))}
                        </div>
                    </div>

                    <Grid className="kit grid__box" />
                </div>

                {/* ===== Education ===== */}
                <div className="box education-container" ref={educationRef}>
                    <div className="spotlight_1 spotlight-pink" style={{ top: '-100px', right: '-100px' }} />

                    <div className="cluster">
                        <h2 className="sub__title">
                            My <span className="primary">Education</span>
                        </h2>
                        <p className="description">
                            Rooted in computer science
                        </p>

                        <div className="education-grid">
                            {[
                                {
                                    degree: "M.Sc in Computer Science",
                                    college: "Government City College, Hyderabad, Telangana, India",
                                    gpa: "7.1 / 10 CGPA",
                                },
                                {
                                    degree: "B.Sc (MECS)",
                                    college: "SR & BGNR Government Degree College, Khammam, Telangana, India",
                                    gpa: "7.32 / 10 CGPA",
                                },
                                {
                                    degree: "CSE (Vocational)",
                                    college: "ASR Govt Juniour College, Khammam, Telangana, India",
                                    gpa: "785 / 1000 Marks",
                                },
                                {
                                    degree: "10th - SSC",
                                    college: "ZPSS High School, Khammam, Telangana, India",
                                    gpa: "7.5 / 10 GPA",
                                },
                            ].map((edu, index) => (
                                <div key={index} className="education-item">
                                    <div className="education-icon">
                                        <FaGraduationCap />
                                    </div>
                                    <div className="education-content">
                                        <h3>{edu.degree}</h3>
                                        <p className="institution">{edu.college}</p>
                                        <span className="education-gpa">{edu.gpa}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <CardUi
                        className="kit card__ui"
                        color="gray"
                        background="rgba(var(--bg-base-rgb), 0.5)"
                    />
                </div>

            </div>
        </section>
    );
};

export default About;
