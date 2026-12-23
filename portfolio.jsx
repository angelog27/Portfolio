import React, { useState, useEffect, useMemo } from 'react';

// Star field for the background effects
const StarField = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 3,
    }));
  }, []);

  //Generates the random stars, then remembers them so we dont re-render them everytime it updates.
  return (
    <div style={starStyles.container}>
      {stars.map((star) => (
        <div
          key={star.id}
          style={{
            ...starStyles.star,
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
// Styles for the star field
const starStyles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
    overflow: 'hidden',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#ffffff',
    borderRadius: '50%',
    animationName: 'twinkle',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },
};
// Address of the Grok Bot Dashboard detail page (hash route, so no router library is needed)
const GROK_ROUTE = '#/projects/grok-bot-dashboard';

// Main Portfolio Component
const Portfolio = () => {
  const [activeTab, setActiveTab] = useState(null);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [route, setRoute] = useState(window.location.hash);

  // Window resize listener
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keep the detail page in sync with the address bar (back/forward buttons, shared links)
  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isGrokDetail = route === GROK_ROUTE;

  const openGrokDetail = () => {
    window.location.hash = GROK_ROUTE;
    window.scrollTo(0, 0);
  };

  // Switch tabs, leaving the detail page if it is open
  const selectTab = (tab) => {
    if (window.location.hash) {
      window.history.pushState('', '', window.location.pathname + window.location.search);
    }
    setRoute('');
    setActiveTab(tab);
    window.scrollTo(0, 0);
  };

  // Which tab the header and nav should show as active
  const currentTab = isGrokDetail ? 'projects' : activeTab;

  //CSS keyframes for animations
  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.2); }
      }
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  //Experience tab in chronological order.
  const experience = [
    {
      role: ' Software Engineering Intern',
      company: 'DSC Dredge',
      img: '/DSC-LOGO.png',
      period: 'June 2026 - August 2026',
      location: 'Reserve, LA',
      description: [
        'Deployed automated SSL/TLS certificate management with Caddy Server across a fleet of company dredges, replacing manual certificate workflows with no downtime and automatic renewal via the ACME protocol.',
        'Built a SaltStack pipeline to remotely provision, configure and manage Caddy across multiple dredge systems (Salt Minions) from a central Salt Master.',
        'Built a React and FastAPI dashboard with a Python backend to monitor Salt Minion status and Salt Master health in real time.',
        'Designed and maintained Salt state files, top.sls mappings and per-device Pillar definitions to deploy software fleet-wide with a single command.',
        'Collaborated daily with automation engineers to design and implement industrial network infrastructure, gaining hands-on experience with Red Lion devices, Guacamole servers, HMIs and Linux-based systems.',
      ]
    },
    {
      role: 'Disney Leadership Program',
      company: 'Walt Disney World',
      img: '/DISNEY-WHITE.png',
      period: 'March 2026',
      location: 'Orlando, FL',
      description: [
        'Operated in a high volume, guest-facing role, developing strong communication and situational problem solving skills in a fast-paced theme park environment.',
        'Completed a competitive leadership workshop at the University of Florida studying leadership styles, team dynamics and decision making under pressure with students from across the country.',
      ]
    },
    {
      role: 'Software Engineering Intern',
      img: '/DSC-LOGO.png',
      company: 'DSC Dredge',
      period: 'June 2024 - August 2024',
      location: 'Reserve, LA',
      description: [
        'Developed a multithreaded Python application to automatically monitor 100+ network devices, integrating the Cradlepoint NetCloud and Smartsheet APIs with Firebase data storage.',
        'Built an SSL certificate monitoring and reporting system, cross-referencing device inventories between Smartsheet and NetCloud and generating automated Excel reports.',
        'Renewed SSL certificates through Ubuntu using a VPN and WinSCP, monitoring certificates daily to cross-reference data for accuracy.',
      ]
    }
  ];

  //Education tab in chronological order.
  const education = [
    {
      degree: 'Bachelor of Science in Software Engineering (Computer Science)',
      institution: 'Louisiana State University',
      period: 'Expected Graduation: May 2027',
      honors: ['Dean\'s List (5 of 6 semesters)', 'GPA: 3.75', 'TOPS Scholarship']
    },
    {
      degree: 'High School Diploma',
      institution: 'Dutchtown High School',
      period: 'Graduated: May 2023',
      honors: ['Honor Roll', 'GPA: 4.0'],
      activities: ['Football', 'Track', 'Nominated Football Team Captain']
    }
  ];

  //My projects ive worked on since getting into college with pictures as well.
  // image: null shows a "Screenshot coming soon" placeholder until a picture is added to /public.
  const projects = [
    {
      name: 'Reelette',
      image: '/reelette.png',
      url: 'https://reelette-movie.com',
      description: [
        'A full stack movie discovery app built to solve the "what do we watch tonight?" problem. It only recommends what users can actually watch on their streaming services.',
        'Smart Spin: an AI-powered twist on the roulette wheel that tailors picks to each user\'s taste.',
        'The Director: an AI chat agent that gives personalized suggestions, alongside a personal Library, a Discover tab and Movie Groups for watching with friends.',
        'Started as my LSU capstone (top 2 in class, nominated for LSU Tiger Tank) and still actively developed. Feel free to check it out and make an account.',
      ],
      tech: ['React', 'TypeScript', 'Python', 'Flask', 'Firebase', 'TMDb API', 'Claude AI']
    },
    {
      name: 'Greenlight',
      image: '/greenlight.png',
      url: 'https://greenlight-game.com',
      description: [
        'A browser game where players cast a director and actors for a plot, then greenlight the film to see its profit.',
        'Built solo with AI-assisted development, including a daily challenge and leaderboard.',
        'Deployed on a custom domain with Firebase Authentication, Firestore and Cloud Functions.',
      ],
      tech: ['JavaScript', 'Firebase', 'Cloudflare Pages']
    },
    {
      name: 'Grok Bot Dashboard',
      image: '/grok-bot-dashboard.png', // inbox pixelated for privacy
      status: 'Runs locally, demo on request',
      detailRoute: GROK_ROUTE,
      description: [
        'A personal dashboard showing my calendar, email, tasks, job applications and a daily brief from an AI agent.',
        'Chat with the agent from the dashboard through an authenticated webhook.',
        'Review-before-action controls for calendar events and job applications.',
      ],
      tech: ['Python', 'Flask', 'Grok Bot', 'Gmail API', 'Google Calendar API']
    },
    {
      name: 'RepRank',
      image: '/reprank.png',
      description: [
        'A full stack fitness tracking app built with Flask and Firebase Firestore, featuring user customization, levels, rankings, social features and chart visualizations. JavaScript and HTML on the frontend, Python on the backend.',
      ],
      tech: ['Flask', 'Firebase', 'Python', 'JavaScript', 'HTML'],
    },
    {
      name: 'Steam Achievement Tracker',
      image: '/steam.png',
      description: [
        'In a group software design and development project, a team of engineers and I built a web application using APIs, Firebase and a Python script to fetch and display Steam user achievements, encouraging a motivational, competitive style of gaming. We then formally presented it to the class.',
      ],
      tech: ['HTML', 'CSS', 'Python', 'Steam API', 'JavaScript']
    }
  ];

  const grokProject = projects.find((p) => p.detailRoute === GROK_ROUTE);

  // Grok Bot Dashboard detail page sections.
  // image: null shows a placeholder; add a cleaned-up screenshot to /public and set its path to replace it.
  const grokFeatures = [
    {
      title: 'Calendar',
      image: null, // e.g. '/grok-calendar.png'
      text: 'My Google Calendar events on the dashboard. Calendar changes go through review-before-action controls, so nothing is added or changed until I approve it.',
    },
    {
      title: 'Email',
      image: null, // e.g. '/grok-email.png'
      text: 'My inbox, pulled in through the Gmail API so it sits next to everything else I need for the day.',
    },
    {
      title: 'Tasks',
      image: null, // e.g. '/grok-tasks.png'
      text: 'My task list on the same screen as my calendar and email.',
    },
    {
      title: 'Job Applications',
      image: null, // e.g. '/grok-jobs.png'
      text: 'Tracks my job applications. Like calendar events, they go through review-before-action controls before anything happens.',
    },
    {
      title: 'Daily Brief',
      image: null, // e.g. '/grok-brief.png'
      text: 'A daily brief written by the AI agent.',
    },
    {
      title: 'Chat with the Agent',
      image: null, // e.g. '/grok-chat.png'
      text: 'I can send chat requests to the agent straight from the dashboard. Requests travel through an authenticated webhook.',
    },
    {
      title: 'Review Before Action',
      image: null, // e.g. '/grok-review.png'
      text: 'Calendar events and job applications wait for my review and approval before any action is taken, so I stay in control of what actually happens.',
    },
  ];

  //Skills tab to show my frontend, backend and programming language skills in a nice format.
  const skills = {
  'AI': ['Claude Code', 'Codex', 'Grok Bot', 'AI agent integration', 'AI chat features'],
  'Languages': ['Python', 'C', 'JavaScript', 'TypeScript', 'Java', 'Assembly', 'YAML', 'Bash'],
  'Frontend': ['React', 'HTML/CSS', 'Vite', 'Tailwind CSS'],
  'Backend': ['Flask', 'FastAPI', 'Node.js'],
  'DevOps & Infrastructure': ['SaltStack', 'Linux', 'WSL', 'Caddy Server', 'Systemd', 'Tailscale', 'Cradlepoint NetCloud Manager', 'Cloudflare Pages', 'Vercel'],
  'Tools & Technologies': ['Git', 'Docker', 'Unity', 'GDB', 'PuTTY'],
  'Databases & Cloud': ['Firebase Firestore', 'Firebase Auth', 'Google Drive API'],
  'APIs & Integrations': ['TMDb API', 'Cradlepoint NetCloud API', 'Smartsheet API', 'Tailscale API', 'Gmail API', 'Google Calendar API'],
};

  //descriptions for each tab whenever they are clicked on.
  const tabDescriptions = {
    experience: "A look at my professional journey, including internships and hands-on engineering roles where I built real world tools.",
    education: "My academic path, from high school through my current studies as a Software Engineering student at LSU.",
    projects: "Personal and team projects I've built along the way, from AI-powered apps and agents to games and fitness trackers.",
    skills: "The languages, frameworks, and tools I've picked up throughout my education and work experience.",
  };

  // Header text for the Grok Bot Dashboard detail page
  const grokDetailHeader = {
    title: 'Grok Bot Dashboard',
    description: 'A closer look at my personal AI agent dashboard. It runs locally on my machine, so there is no public demo, but I\'m happy to show it on request.',
  };

  // Generate responsive styles based on window width
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
      position: 'relative',
      zIndex: 1,
    },
    hero: {
      display: 'flex',
      position: 'relative',
      flexDirection: windowWidth <= 1279 ? 'column' : 'row',
    },
    imageContainer: {
      flex: windowWidth <= 1279 ? 'none' : '0 0 35%',
      width: windowWidth <= 1279 ? '100%' : 'auto',
      backgroundColor: '#000000',
      display: 'flex',
      alignItems: 'top',
      justifyContent: 'center',
      position: 'relative',
      padding: windowWidth <= 600 ? '30px 20px' : windowWidth <= 1279 ? '40px' : '80px',
    },
    imagePlaceholder: {
      width: windowWidth <= 600 ? '220px' : windowWidth <= 1279 ? '260px' : '400px',
      height: windowWidth <= 600 ? '290px' : windowWidth <= 1279 ? '350px' : '550px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: '#111111',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'grayscale(100%)',
      border: '1px solid #333333',
      transition: 'filter 0.3s ease',
    },
    aboutSection: {
      flex: windowWidth <= 1279 ? 'none' : '0 0 50%',
      width: windowWidth <= 1279 ? '100%' : 'auto',
      display: 'flex',
      alignItems: 'center',
      padding: windowWidth <= 600 ? '30px 20px' : windowWidth <= 1279 ? '40px' : '80px',
      backgroundColor: '#000000',
    },
    aboutContent: {
      maxWidth: windowWidth <= 1279 ? '100%' : '600px',
    },
    name: {
      fontSize: windowWidth <= 600 ? '36px' : windowWidth <= 1279 ? '48px' : '72px',
      fontWeight: '700',
      margin: '0 0 16px 0',
      letterSpacing: windowWidth <= 600 ? '-1px' : '-2px',
      lineHeight: '1',
    },
    title: {
      fontSize: windowWidth <= 600 ? '18px' : '24px',
      fontWeight: '300',
      margin: '0 0 40px 0',
      color: '#999999',
      letterSpacing: '1px',
    },
    bio: {
      fontSize: windowWidth <= 600 ? '15px' : '18px',
      lineHeight: '1.8',
      margin: '0 0 40px 0',
      color: '#cccccc',
    },
    contact: {
      display: 'flex',
      flexDirection: windowWidth <= 600 ? 'column' : 'row',
      gap: windowWidth <= 600 ? '16px' : '32px',
      alignItems: windowWidth <= 600 ? 'center' : 'flex-start',
    },
    contactHeader: {
      width: windowWidth <= 600 ? '100%' : 'auto',
      textAlign: windowWidth <= 600 ? 'center' : 'left',
    },
    contactLink: {
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '16px',
      fontWeight: '500',
      borderBottom: '2px solid #ffffff',
      paddingBottom: '4px',
      transition: 'opacity 0.3s',
      cursor: 'pointer',
    },
    nav: {
      display: 'flex',
      justifyContent: 'flex-start',
      flexWrap: windowWidth <= 600 ? 'wrap' : 'nowrap',
      gap: '0',
      backgroundColor: '#000000',
      borderBottom: '1px solid #333333',
      marginBottom: '30px',
    },
    tab: {
      padding: windowWidth <= 600 ? '12px 10px' : '12px 24px',
      backgroundColor: 'transparent',
      border: 'none',
      color: '#666666',
      fontSize: windowWidth <= 600 ? '11px' : '14px',
      fontWeight: '600',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      transition: 'all 0.3s',
      borderRight: '1px solid #333333',
      flex: windowWidth <= 600 ? '1 1 48%' : 'none',
    },
    homeTab: {
      padding: '8px 16px',
      fontSize: '12px',
    },
    activeTab: {
      color: '#ffffff',
      backgroundColor: '#111111',
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: windowWidth <= 600 ? '40px 20px' : windowWidth <= 1279 ? '60px 40px' : '120px 80px',
    },
    section: {
      animation: 'fadeIn 0.5s ease-in',
    },
    card: {
      marginBottom: '60px',
      paddingBottom: '60px',
      borderBottom: '1px solid #222222',
    },
    cardTitle: {
      fontSize: windowWidth <= 600 ? '22px' : '32px',
      fontWeight: '600',
      margin: '0 0 8px 0',
      letterSpacing: '-1px',
    },
    cardSubtitle: {
      fontSize: windowWidth <= 600 ? '16px' : '20px',
      fontWeight: '400',
      margin: '0 0 8px 0',
      color: '#999999',
    },
    cardPeriod: {
      fontSize: '14px',
      color: '#666666',
      margin: '0 0 20px 0',
      letterSpacing: '1px',
    },
    cardDescription: {
      fontSize: windowWidth <= 600 ? '14px' : '16px',
      lineHeight: '1.8',
      color: '#cccccc',
      margin: '0',
    },
    honors: {
      marginTop: '20px',
    },
    honorsLabel: {
      fontSize: '14px',
      color: '#999999',
      margin: '0 0 12px 0',
      fontWeight: '600',
      letterSpacing: '1px',
    },
    honorBadge: {
      display: 'inline-block',
      padding: '8px 16px',
      backgroundColor: '#ffffff',
      color: '#000000',
      fontSize: '12px',
      fontWeight: '600',
      marginRight: '12px',
      marginBottom: '8px',
      letterSpacing: '0.5px',
    },
    techStack: {
      marginTop: '20px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
    },
    techBadge: {
      padding: '8px 16px',
      border: '1px solid #ffffff',
      color: '#ffffff',
      fontSize: '12px',
      fontWeight: '500',
      letterSpacing: '0.5px',
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: windowWidth <= 600 ? '1fr' : 'repeat(2, 1fr)',
      gap: windowWidth <= 600 ? '30px' : '60px',
    },
    skillCategory: {
      marginBottom: '40px',
    },
    skillCategoryTitle: {
      fontSize: '18px',
      fontWeight: '600',
      margin: '0 0 24px 0',
      letterSpacing: '1px',
      color: '#ffffff',
      borderBottom: '2px solid #ffffff',
      paddingBottom: '12px',
    },
    skillsList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
    },
    skillItem: {
      padding: '12px 20px',
      backgroundColor: '#111111',
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: '500',
      border: '1px solid #333333',
      letterSpacing: '0.5px',
    },
    projectLayout: {
      display: 'flex',
      flexDirection: windowWidth <= 1279 ? 'column' : 'row',
      gap: windowWidth <= 600 ? '20px' : windowWidth <= 1279 ? '30px' : '50px',
      alignItems: 'flex-start',
    },
    projectImageContainer: {
      width: windowWidth <= 600 ? '100%' : windowWidth <= 1279 ? '100%' : '600px',
      height: windowWidth <= 600 ? '220px' : windowWidth <= 1279 ? '300px' : '400px',
      flexShrink: 0,
      overflow: 'hidden',
      backgroundColor: '#111111',
      border: '1px solid #333333',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    },
    projectImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    projectDetails: {
      flex: 1,
    },
    logo: {
      width: '24px',
      height: '24px',
      marginRight: '8px',
      verticalAlign: 'middle',
    },
    companyLogo: {
      width: '40px',
      height: '40px',
      marginRight: '12px',
      verticalAlign: 'middle',
      objectFit: 'contain',
    },
    contactIcon: {
      width: '34px',
      height: '34px',
    },
    footer: {
      backgroundColor: '#000000',
      borderTop: '1px solid #333333',
      padding: '40px 20px',
      textAlign: 'center',
      marginTop: '80px',
    },
    footerText: {
      color: '#666666',
      fontSize: windowWidth <= 600 ? '12px' : '14px',
      margin: '8px 0',
      letterSpacing: '1px',
    },
    // Screenshot placeholder, sized by its container
    screenshotPlaceholder: {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      border: '1px dashed #444444',
      backgroundColor: '#111111',
      color: '#666666',
      fontSize: '12px',
      fontWeight: '600',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      textAlign: 'center',
      padding: '20px',
    },
    descriptionList: {
      fontSize: windowWidth <= 600 ? '14px' : '16px',
      lineHeight: '1.8',
      color: '#cccccc',
      margin: '0',
    },
    statusBadge: {
      display: 'inline-block',
      padding: '6px 12px',
      border: '1px solid #666666',
      color: '#999999',
      fontSize: '12px',
      fontWeight: '600',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      margin: '0 0 20px 0',
    },
    projectActions: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '24px',
      marginTop: '24px',
    },
    actionLink: {
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '600',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      borderBottom: '2px solid #ffffff',
      paddingBottom: '4px',
      background: 'none',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
    },
    detailHero: {
      width: '100%',
      height: windowWidth <= 600 ? '220px' : windowWidth <= 1279 ? '360px' : '520px',
      overflow: 'hidden',
      backgroundColor: '#111111',
      border: '1px solid #333333',
      marginBottom: '60px',
    },
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: windowWidth <= 900 ? '1fr' : 'repeat(2, 1fr)',
      gap: windowWidth <= 600 ? '40px' : '60px',
    },
    featureImage: {
      width: '100%',
      height: windowWidth <= 600 ? '200px' : '260px',
      overflow: 'hidden',
      backgroundColor: '#111111',
      border: '1px solid #333333',
      marginBottom: '24px',
    },
  };

  // Shows a screenshot, or a placeholder box until one is added
  const Screenshot = ({ src, alt }) => (
    src
      ? <img src={src} alt={alt} style={styles.projectImage} />
      : (
        <div style={styles.screenshotPlaceholder} role="img" aria-label={`${alt} screenshot coming soon`}>
          <span>Screenshot coming soon</span>
          <span style={{ color: '#444444', letterSpacing: '1px' }}>{alt}</span>
        </div>
      )
  );

  return (
    <div style={styles.container}>
      {/* Animated Star Background */}
      <StarField />

      {/* Hero Section */}
      <div style={styles.hero} className="hero">
        {/* Left - Large Image (only on Home) */}
        {currentTab === null && (
          <div style={styles.imageContainer} className="image-container">
            <div
              className="image-placeholder"
              style={{
                ...styles.imagePlaceholder,
                transform: isImageHovered ? 'scale(1.05)' : 'scale(1)',
                boxShadow: isImageHovered ? '0 20px 60px rgba(255, 255, 255, 0.2)' : 'none',
              }}
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseLeave={() => setIsImageHovered(false)}
            >
              <img
                src="/angelo.JPEG"
                alt="Angelo"
                style={{
                  ...styles.image,
                  filter: isImageHovered ? 'grayscale(50%)' : 'grayscale(100%)',
                }}
              />
            </div>
          </div>
        )}

        {/* Right - About Me / Tab Header */}
        <div className="about-section" style={{
          ...styles.aboutSection,
          ...(currentTab !== null ? { flex: '1', justifyContent: 'center', padding: '60px 80px' } : {})
        }}>
          <div className="about-content" style={{
            ...styles.aboutContent,
            ...(currentTab !== null ? { textAlign: 'center', maxWidth: '1200px' } : {})
          }}>
            <nav className="nav-bar" style={{
              ...styles.nav,
              ...(currentTab !== null ? { justifyContent: 'center' } : {})
            }}>
              <button
                onClick={() => selectTab(null)}
                style={{
                  ...styles.tab,
                  ...styles.homeTab,
                  ...(currentTab === null ? styles.activeTab : {})
                }}
              >
                Home
              </button>
              {['experience', 'education', 'projects', 'skills'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => selectTab(tab)}
                  style={{
                    ...styles.tab,
                    ...(currentTab === tab ? styles.activeTab : {})
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
            {currentTab === null ? (
              <>

                <h1 style={styles.name}>Angelo Gonzales</h1>
                <h2 style={styles.title}>Software Engineer</h2>
                <p style={styles.bio}>
                  I'm a senior Software Engineering (Computer Science) student at LSU, graduating in May 2027.
                  I've completed two software engineering internships at DSC Dredge, in the summers of 2024 and 2026,
                  where I automated SSL certificate management, built a SaltStack pipeline to deploy software across
                  a fleet of dredges, and built a React and FastAPI dashboard to monitor system health. Lately my focus
                  is on AI features and agents, from The Director and Smart Spin in Reelette to my own Grok Bot Dashboard.
                  I have experience using Python, JavaScript, TypeScript, C and Java.
                  I'm very passionate in what I do, and I'm always looking for new ways to learn and improve my
                  problem solving skills. Thanks for visiting.
                </p>
                <h1 style={styles.name}>Why me?</h1>
                <p style={styles.bio}>
                  I am a <b>dedicated</b> and <b>passionate</b> software engineering student with strong technical skills.
                  Not only do I have the experience and knowledge to excel in software engineering roles, but
                   I also have the drive and work ethic to continuously learn and grow. 
                   I am a <b>team player</b> who thrives in collaborative environments, and I am always eager to contribute my skills to help achieve team goals.
                    With my combination of technical expertise, passion for software development, and strong work ethic, I believe I would be a valuable asset to any software engineering team.
                    As someone who has done the dirty work of playing sports and leading teams,I have developed a strong sense of discipline, teamwork, and leadership that I bring to my software engineering work. I am not afraid to take on challenges and put in the hard work necessary to achieve success, and I am always looking for ways to improve and grow as an engineer.
                </p>
                <div style={styles.contact}>
                  <h4 style={styles.contactHeader}>Connect with me:</h4>
                  <a href="mailto:gonzales12098@gmail.com" style={styles.contactLink}><img src="/email.webp" alt="Email" style={styles.contactIcon} /></a>
                  <a href="https://github.com/angelog27" style={styles.contactLink}><img src = "white-github.png" alt = "GitHub" style = {styles.contactIcon} /></a>
                  <a href="https://www.linkedin.com/in/angelo-gonzales-bb0a4a358/" style={styles.contactLink}><img src = "white-linkedin.png" alt = "LinkedIn" style = {styles.contactIcon} /></a>
                </div>
              </>
            ) : isGrokDetail ? (
              <div key="grok-detail" style={{ animation: 'fadeIn 0.5s ease-out' }}>
                <h1 style={styles.name}>{grokDetailHeader.title}</h1>
                <p style={styles.bio}>{grokDetailHeader.description}</p>
              </div>
            ) : (
              <div key={currentTab} style={{ animation: 'fadeIn 0.5s ease-out' }}>
                <h1 style={styles.name}>{currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}</h1>
                <p style={styles.bio}>{tabDescriptions[currentTab]}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div style={styles.content} className="content-area">
        {isGrokDetail && (
          <div style={styles.section}>
            <div style={{ marginBottom: '40px' }}>
              <button onClick={() => selectTab('projects')} style={styles.actionLink}>
                ← Back to Projects
              </button>
            </div>

            <span style={styles.statusBadge}>Runs locally, demo on request</span>

            <div style={styles.detailHero}>
              <Screenshot src={grokProject.image} alt="Grok Bot Dashboard overview" />
            </div>

            <div style={styles.featureGrid}>
              {grokFeatures.map((feature, index) => (
                <div key={feature.title} style={{
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}>
                  <div style={styles.featureImage}>
                    <Screenshot src={feature.image} alt={feature.title} />
                  </div>
                  <h3 style={styles.cardTitle}>{feature.title}</h3>
                  <p style={styles.cardDescription}>{feature.text}</p>
                </div>
              ))}
            </div>

            <div style={{ ...styles.card, borderBottom: 'none', marginTop: '60px', marginBottom: '0', paddingBottom: '0' }}>
              <p style={styles.honorsLabel}>Built with:</p>
              <div style={styles.techStack}>
                {grokProject.tech.map((tech) => (
                  <span key={tech} style={styles.techBadge}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {!isGrokDetail && activeTab === 'experience' && (
          <div style={styles.section}>
            {experience.map((exp, index) => (
              <div key={index} style={{
                ...styles.card,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
              }}>
                <h3 style={styles.cardTitle}>{exp.role}</h3>
                <h4 style={styles.cardSubtitle}>
                  {exp.img && <img src={exp.img} alt={exp.company} style={styles.companyLogo} />}
                  {exp.company}
                </h4>
                <p style={styles.cardPeriod}>{exp.period}</p>
                <ul style={styles.descriptionList}>
                  {exp.description.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {!isGrokDetail && activeTab === 'education' && (
          <div style={styles.section}>
            {education.map((edu, index) => (
              <div key={index} style={{
                ...styles.card,
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
              }}>
                <h3 style={styles.cardTitle}>{edu.degree}</h3>
                <h4 style={styles.cardSubtitle}>{edu.institution}</h4>
                <p style={styles.cardPeriod}>{edu.period}</p>
                {edu.honors && (
                  <div style={styles.honors}>
                    <p style={styles.honorsLabel}>Honors:</p>
                    {edu.honors.map((honor, i) => (
                      <span key={i} style={styles.honorBadge}>{honor}</span>
                    ))}
                  </div>
                )}
                {edu.activities && (
                  <div style={styles.honors}>
                    <p style={styles.honorsLabel}>Activities:</p>
                    {edu.activities.map((activity, i) => (
                      <span key={i} style={styles.honorBadge}>{activity}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!isGrokDetail && activeTab === 'projects' && (
  <div style={styles.section}>
    {projects.map((project, index) => (
      <div key={index} style={{
        ...styles.card,
        animation: `fadeInUp 0.6s ease-out forwards`,
        animationDelay: `${index * 0.15}s`,
        opacity: 0,
      }}>
        <div style={styles.projectLayout} className="project-layout">
          {/* Project Image with Hover Effect - LEFT SIDE */}
          <div
            className="project-image-wrapper"
            style={{
              ...styles.projectImageContainer,
              transform: hoveredProject === index ? 'scale(1.05)' : 'scale(1)',
              boxShadow: hoveredProject === index ? '0 20px 60px rgba(255, 255, 255, 0.2)' : 'none',
            }}
            onMouseEnter={() => setHoveredProject(index)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <Screenshot src={project.image} alt={project.name} />
          </div>

          {/* Project Details - RIGHT SIDE */}
          <div style={styles.projectDetails}>
            <h3 style={styles.cardTitle}>{project.name}</h3>
            {project.status && <span style={styles.statusBadge}>{project.status}</span>}
            <ul style={styles.descriptionList}>
              {project.description.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <div style={styles.techStack}>
              {project.tech.map((tech, i) => (
                <span key={i} style={styles.techBadge}>{tech}</span>
              ))}
            </div>
            {(project.url || project.detailRoute) && (
              <div style={styles.projectActions}>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" style={styles.actionLink}>
                    Visit site ↗
                  </a>
                )}
                {project.detailRoute && (
                  <button onClick={openGrokDetail} style={styles.actionLink}>
                    View details →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    ))}
  </div>
)}


        {!isGrokDetail && activeTab === 'skills' && (
          <div style={styles.section}>
            <div style={styles.skillsGrid} className="skills-grid-container">
              {Object.entries(skills).map(([category, items], index) => (
                <div key={category} style={{
                  ...styles.skillCategory,
                  animation: `fadeInUp 0.6s ease-out forwards`,
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}>
                  <h3 style={styles.skillCategoryTitle}>{category}</h3>
                  <div style={styles.skillsList}>
                    {items.map((skill, i) => (
                      <span key={i} style={styles.skillItem}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      
      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>© 2026 Angelo Gonzales</p>
        <p style={styles.footerText}>Last updated: December 22, 2026</p>
      </footer>
    </div>
  );
};

export default Portfolio;

