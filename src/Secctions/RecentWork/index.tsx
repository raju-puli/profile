import { useCallback, useRef, useState, memo, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { recentProjects } from "../../source";
import { FaReact, FaAngular, FaHtml5, FaCss3Alt, FaBootstrap, FaNodeJs, FaGitAlt, FaDatabase, FaServer, FaMoneyBillAlt, FaLanguage, FaGlobe, FaExternalLinkAlt, FaBolt } from "react-icons/fa";
import { SiTypescript, SiSocketdotio, SiVite, SiKonva } from "react-icons/si";
import { FiGithub } from "react-icons/fi";
import { Autoplay, EffectCreative } from "swiper/modules";
import { Swiper as SwiperType } from "swiper/types";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import pokerImage from "../../assets/projects/kingsroom24_game.png";
import clansagaWebsite from "../../assets/projects/clansaga_website.png";
import churchWebsite from "../../assets/projects/church_website.png";
import kingspokerLandingPage from "../../assets/projects/kingspoker_landing_page.png";
import riverpokerGame from "../../assets/projects/riverpoker_game.png";
import riverpokerWebsite from "../../assets/projects/riverpoker_website.png";
import rrrcasinoWebsite from "../../assets/projects/rrrcasino_website.png";
import americanRoulette from "../../assets/projects/american_roulette_non_timer.png";
import europeanRoulette from "../../assets/projects/europian_roulette_non_timer.png";
import playbet_website from "../../assets/projects/playbet_website.png";
import rajpoker_website from "../../assets/projects/rajpoker_website.png";
import rajpoker_game from "../../assets/projects/rajpoker_game.png";
import south_rummy_website from "../../assets/projects/south_rummy_website.png";

import "swiper/css";
import "./recentwork.css";

interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  github?: string;
  technologies: { name: string; icon: string }[];
}

interface TechIconMap {
  [key: string]: React.ElementType;
}

interface ImagePreloaderProps {
  src: string;
  alt: string;
  onError: () => void;
  className?: string;
}

interface ProjectCardProps {
  project: Project;
  isActive: boolean;
  onImageError: (title: string) => void;
  techIconMap: TechIconMap;
}

const imageMap: Record<string, string> = {
  kingsroom24_game: pokerImage,
  clansaga_website: clansagaWebsite,
  church_website: churchWebsite,
  kingspoker_landing_page: kingspokerLandingPage,
  riverpoker_game: riverpokerGame,
  riverpoker_website: riverpokerWebsite,
  rrrcasino_website: rrrcasinoWebsite,
  american_roulette_non_timer: americanRoulette,
  playbet_website: playbet_website,
  europian_roulette_non_timer: europeanRoulette,
  rajpoker_website: rajpoker_website,
  rajpoker_game: rajpoker_game,
  south_rummy_website: south_rummy_website
};

const techIconMap: Record<string, React.ElementType> = {
  react: FaReact,
  angular: FaAngular,
  html5: FaHtml5,
  css3: FaCss3Alt,
  bootstrap: FaBootstrap,
  nodejs: FaNodeJs,
  git: FaGitAlt,
  database: FaDatabase,
  server: FaServer,
  payment: FaMoneyBillAlt,
  language: FaLanguage,
  gsap: FaBolt,
  vite: SiVite,
  typescript: SiTypescript,
  websocket: FaGlobe,
  "socket.io": SiSocketdotio,
  konva: SiKonva,
  api: FaServer,
  currency: FaMoneyBillAlt,
};

const ImagePreloader: React.FC<ImagePreloaderProps> = memo(({
  src, alt, onError, className
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setError(true);
    onError();
  }, [onError]);

  return (
    <div className={`image-container ${className || ''}`}>
      {!loaded && !error && (
        <div className="image-skeleton">
          <div className="skeleton-shimmer"></div>
        </div>
      )}
      {error ? (
        <div className="image-placeholder">
          <div className="placeholder-icon">
            <FaExternalLinkAlt />
          </div>
          <p>Image not available</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className={loaded ? "loaded" : ""}
          loading="lazy"
        />
      )}
    </div>
  );
});

ImagePreloader.displayName = 'ImagePreloader';

const getProjectImage = (imageKey: string): string => {
  return imageMap[imageKey] || imageKey;
};

const ProjectCard: React.FC<ProjectCardProps> = memo(({
  project,
  isActive,
  onImageError,
  techIconMap
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imagePath = useMemo(() => getProjectImage(project.image), [project.image]);

  useGSAP(() => {
    if (isActive && cardRef.current) {
      gsap.to(cardRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      });
    }
  }, [isActive]);

  return (
    <div
      className={`project-cards ${isActive ? "active" : ""}`}
      ref={cardRef}
    >
      <div className="project-image">
        <ImagePreloader
          src={imagePath}
          alt={project.title}
          onError={() => onImageError(project.title)}
          className="project-img"
        />
        <div className="project-overlay">
          <div className="project-actions">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`View ${project.title} live`}
            >
              <FaExternalLinkAlt />
              <span>Live Demo</span>
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
                aria-label="View source code"
              >
                <FiGithub />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tech-tags">
          {project.technologies.map((tech, i) => {
            const IconComponent = techIconMap[tech.icon] || FaExternalLinkAlt;
            return (
              <span key={i} className="tech-tag">
                <IconComponent />
                <span>{tech.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
});

ProjectCard.displayName = 'ProjectCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Recentwork = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const swiperRef = useRef<SwiperType | null>(null);
  const container = useRef<HTMLDivElement>(null);

  const settings = useMemo(() => ({
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    loop: true,
    speed: 800,
    centeredSlides: true,
    modules: [Autoplay, EffectCreative],
    effect: "creative" as const,
    creativeEffect: {
      prev: {
        translate: [-window.innerWidth * 0.4, 0, -200],
        rotate: [0, 0, -5],
        opacity: 0.4,
      },
      next: {
        translate: [window.innerWidth * 0.4, 0, -200],
        rotate: [0, 0, 5],
        opacity: 0.4,
      },
    },
    breakpoints: {
      600: {
        slidesPerView: "auto" as unknown as number,
      },
    },
    onSlideChange: (swiper: SwiperType) => {
      setActiveIndex(swiper.realIndex);
    },
    onSwiper: (swiper: SwiperType) => {
      swiperRef.current = swiper;
    },
  }), []);

  const handleImageError = useCallback((projectTitle: string) => {
    setImageErrors(prev => ({ ...prev, [projectTitle]: true }));
  }, [imageErrors]);

  useGSAP(() => {
    if (container.current) {
      gsap
        .timeline({
          delay: 0.5,
          scrollTrigger: {
            trigger: container.current,
            start: "20% bottom",
            end: "bottom top",
            toggleActions: "play none none reverse",
          },
        })
        .from(".section__header .sub__title", {
          opacity: 0,
          x: -30,
          duration: 0.8,
        })
        .from(".testimonial", {
          opacity: 0,
          y: 30,
          stagger: 0.3,
          duration: 0.7,
        });
    }
  }, { scope: container });

  return (
    <section id="recentprojects" ref={container}>
      <div className="section__header">
        <h2 className="sub__title">
          My <span className="primary">Recent Work</span>
        </h2>
        <p className="section-description">
          Swipe or use the navigation below to explore my latest projects
        </p>
      </div>

      <Swiper
        {...settings}
        className="recentprojects"
      >
        {recentProjects.map((project: Project, index) => (
          <SwiperSlide
            className={`testimonial ${index === activeIndex ? "active" : ""}`}
            key={project.title}
          >
            <ProjectCard
              project={project}
              isActive={index === activeIndex}
              onImageError={handleImageError}
              techIconMap={techIconMap}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper-controls">
        <button
          className="swiper-button-prev"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous project"
        >
          &lt;
        </button>

        <div className="swiper-pagination">
          {recentProjects.map((_, index) => (
            <button
              key={index}
              className={`pagination-bullet ${index === activeIndex ? "active" : ""}`}
              aria-label={`Go to project ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => swiperRef.current?.slideToLoop(index)}
            ></button>
          ))}
        </div>

        <button
          className="swiper-button-next"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next project"
        >
          &gt;
        </button>
      </div>
    </section>
  );
};

export default Recentwork;