import React, { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import { FaBrain, FaCode, FaRocket, FaTrophy, FaUniversity, FaHeart, FaLightbulb, FaCogs, FaProjectDiagram, FaAward, FaGraduationCap, FaStar } from 'react-icons/fa';
import './AboutBento.css';

const DEFAULT_SPOTLIGHT_RADIUS = 200;
const DEFAULT_PARTICLE_COUNT = 15;
const DEFAULT_GLOW_COLOR = '#3b82f6';

const AboutBento = ({
  textAutoHide = true,
  enableStars = false,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = true,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true
}) => {
  const gridRef = useRef(null);
  const spotlightRef = useRef(null);
  const particlesRef = useRef([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // About page data
  const aboutCards = [
    {
      id: 'profile',
      title: 'Profile',
      icon: FaStar,
      content: 'AI Engineer & ML Specialist',
      description: 'Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot',
      color: 'from-blue-500 to-purple-500',
      size: 'large'
    },
    {
      id: 'education',
      title: 'Education',
      icon: FaUniversity,
      content: 'BS Artificial Intelligence',
      description: 'COMSATS University Islamabad, Expected 2025',
      color: 'from-green-500 to-teal-500',
      size: 'medium'
    },
    {
      id: 'achievement',
      title: 'Achievement',
      icon: FaTrophy,
      content: '1st Place Winner',
      description: 'COMSATS Career Expo 2025 - PIXIE Robot Project',
      color: 'from-yellow-500 to-orange-500',
      size: 'medium'
    },
    {
      id: 'ai-skills',
      title: 'AI & ML',
      icon: FaBrain,
      content: 'Expert Level',
      description: 'TensorFlow, PyTorch, OpenCV, Computer Vision, NLP',
      color: 'from-purple-500 to-pink-500',
      size: 'large'
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: FaCode,
      content: 'Full Stack',
      description: 'React, Node.js, Firebase, JavaScript, Python',
      color: 'from-blue-500 to-cyan-500',
      size: 'medium'
    },
    {
      id: 'tools',
      title: 'Tools & Tech',
      icon: FaCogs,
      content: 'Professional',
      description: 'Docker, AWS, Linux, VS Code, Git, Jupyter',
      color: 'from-gray-500 to-gray-600',
      size: 'medium'
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: FaProjectDiagram,
      content: 'PIXIE Robot',
      description: 'AI-Powered Assistant with Voice & Vision',
      color: 'from-indigo-500 to-purple-500',
      size: 'large'
    },
    {
      id: 'passion',
      title: 'Passion',
      icon: FaHeart,
      content: 'Innovation',
      description: 'Creating intelligent solutions that make a difference',
      color: 'from-red-500 to-pink-500',
      size: 'medium'
    },
    {
      id: 'vision',
      title: 'Vision',
      icon: FaLightbulb,
      content: 'Future of AI',
      description: 'Building the next generation of AI applications',
      color: 'from-yellow-400 to-orange-500',
      size: 'medium'
    }
  ];

  useEffect(() => {
    if (disableAnimations) return;

    const ctx = gsap.context(() => {
      // Initial setup
      gsap.set('.about-card', { 
        opacity: 0, 
        y: 50,
        scale: 0.8
      });

      // Staggered entrance animation
      gsap.to('.about-card', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        delay: 0.2
      });

      // Continuous subtle animations
      gsap.to('.about-card', {
        y: '+=5',
        duration: 2,
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

    }, gridRef);

    setIsLoaded(true);

    return () => ctx.revert();
  }, [disableAnimations]);

  const handleCardClick = useCallback((cardId) => {
    if (!clickEffect) return;

    const card = document.querySelector(`[data-card-id="${cardId}"]`);
    if (!card) return;

    gsap.to(card, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
  }, [clickEffect]);

  const handleMouseMove = useCallback((e) => {
    if (!enableSpotlight || !spotlightRef.current) return;

    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    gsap.to(spotlightRef.current, {
      x: x - spotlightRadius,
      y: y - spotlightRadius,
      duration: 0.3,
      ease: 'power2.out'
    });
  }, [enableSpotlight, spotlightRadius]);

  const handleMouseEnter = useCallback((e) => {
    if (!enableBorderGlow) return;

    const card = e.currentTarget;
    gsap.to(card, {
      boxShadow: `0 0 30px ${glowColor}40`,
      duration: 0.3
    });
  }, [enableBorderGlow, glowColor]);

  const handleMouseLeave = useCallback((e) => {
    if (!enableBorderGlow) return;

    const card = e.currentTarget;
    gsap.to(card, {
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      duration: 0.3
    });
  }, [enableBorderGlow]);

  return (
    <div 
      ref={gridRef}
      className="about-bento-container"
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight Effect */}
      {enableSpotlight && (
        <div
          ref={spotlightRef}
          className="about-spotlight"
          style={{
            width: spotlightRadius * 2,
            height: spotlightRadius * 2,
            background: `radial-gradient(circle, ${glowColor}20 0%, transparent 70%)`,
            borderRadius: '50%',
            pointerEvents: 'none',
            position: 'absolute',
            zIndex: 1
          }}
        />
      )}

      {/* Cards Grid */}
      <div className="about-cards-grid">
        {aboutCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              data-card-id={card.id}
              className={`about-card ${card.size}`}
              onClick={() => handleCardClick(card.id)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{
                '--glow-color': glowColor,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="about-card-content">
                <div className={`about-card-icon bg-blue-600 hover:bg-blue-700 transition-colors duration-300 border-2 border-blue-500 hover:border-blue-400`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="about-card-title">{card.title}</h3>
                <p className="about-card-main">{card.content}</p>
                <p className="about-card-description">{card.description}</p>
              </div>
              
              {/* Glow Effect */}
              <div 
                className="about-card-glow"
                style={{
                  background: `linear-gradient(45deg, ${glowColor}20, transparent)`
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AboutBento;
