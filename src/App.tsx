import { useEffect, useState, type MouseEvent } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "./App.css";

const projects = [
  {
    id: "cultural",
    title: "Virtual Cultural Exchange",
    subtitle: "Final-Year Project",
    role: "UX/UI Design / Full-Stack Development",
    description: "A multilingual platform that helps international students explore and share cultural experiences through interactive virtual stalls, comments, ratings and real-time translation.",
    tools: "Figma / Next.js / Supabase",
  },
  {
    id: "chat",
    title: "Group Chat Platform",
    subtitle: "Desktop Communication Experience",
    role: "Product Design / UI / React",
    description: "A multi-column workspace for group discussions, direct messages and member management, designed to keep complex conversations clear and easy to navigate.",
    tools: "React / Express.js / WebSockets",
  },
  {
    id: "market",
    title: "LboroList",
    subtitle: "Student Marketplace Mobile App",
    role: "UX/UI Design / Mobile Development",
    description: "An Android marketplace for Loughborough students to discover, list, buy and swap second-hand items, with messaging and safer campus meet-up planning.",
    tools: "Figma / Kotlin / Android Studio",
  },
  {
    id: "support",
    title: "Feedback & Extension Requests",
    subtitle: "Student Support Application",
    role: "HCI / User Research / Prototyping",
    description: "A calm, accessible experience for requesting academic extensions and reviewing feedback, developed through interviews, user flows and usability testing.",
    tools: "Figma / Usability Testing",
  },
];

const projectImages: Record<string, string> = { cultural: "/portfolio/virtual-cultural-exchange.jpg", chat: "/portfolio/group-chat-platform.png", market: "/portfolio/student-marketplace-screens.jpg", support: "/portfolio/feedback-extension-process.jpg" };

function ProjectArtwork({ id }: { id: string }) {
  if (id === "cultural") return <div className="mockup cultural"><div className="browser"><span className="browserBar" /><b>Welcome to the world</b><p>Explore cultures shared by students</p><div className="stallRow"><i /><i /><i /></div></div><div className="phone"><small>Discover</small><b>Virtual stalls</b><i /><i /></div><div className="hello">HELLO<br /><small>12 cultures online</small></div></div>;
  if (id === "chat") return <div className="mockup chat"><div className="chatWindow"><aside><b>KB</b><i /><i /><i /></aside><section><b>Messages</b><span /><span className="active" /><span /><span /></section><main><b>Design Team</b><p>Hey! The new flow is ready.</p><p className="sent">Looks great - nice work!</p><input placeholder="Write a message..." /></main><div className="members"><b>Members</b><span /><span /><span /></div></div></div>;
  if (id === "market") return <div className="mockup market"><div className="mobile left"><small>Good afternoon</small><b>Find it on campus.</b><span className="search">Search items</span><div className="products"><i /><i /><i /><i /></div></div><div className="mobile right"><small>Item details</small><div className="itemPhoto" /><b>Vintage desk lamp</b><p>GBP 18  /  On campus</p><button>Message seller</button></div></div>;
  return <div className="mockup support"><div className="form"><small>STEP 2 OF 4</small><b>Tell us what happened</b><label>Reason for request</label><span>Select a reason</span><label>Supporting details</label><i /><button>Continue</button></div><div className="confirmation"><b>DONE</b><strong>Request submitted</strong><small>We will keep you updated.</small></div></div>;
}

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const isWork = pathname === "/" || pathname === "/work";
  const isProject = pathname.startsWith("/projects/");

  const navigate = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({}, "", path);
    setPathname(path);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHistory = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handleHistory);
    return () => window.removeEventListener("popstate", handleHistory);
  }, []);
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("isVisible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px" });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setShowTop(window.scrollY > 600);
      setScrollProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);
  return (
    <div className="site" id="top">
      <header>
        <a
          className="logo"
          href="/work"
          onClick={(event) => navigate(event, "/work")}
        >
          KUBBY BRIGGS
        </a>

        <button
          className={`menu ${menuOpen ? "isOpen" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={menuOpen ? "open" : ""}
        >
          <a
            className={isWork || isProject ? "activePage" : ""}
            href="/work"
            onClick={(event) => navigate(event, "/work")}
          >
            UX DESIGN
          </a>

          <a
            className={pathname === "/creative" ? "activePage" : ""}
            href="/creative"
            onClick={(event) => navigate(event, "/creative")}
          >
            CREATIVE WORK
          </a>

          <a
            className={pathname === "/about" ? "activePage" : ""}
            href="/about"
            onClick={(event) => navigate(event, "/about")}
          >
            ABOUT ME
          </a>

          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);

              window.requestAnimationFrame(() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              });
            }}
          >
            CONTACT
          </a>

          <button
            className={`themeToggle sunMoonToggle ${darkMode ? "isDark" : ""}`}
            type="button"
            onClick={() => setDarkMode((current) => !current)}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            aria-pressed={darkMode}
          >
            <span className="sunMoonTrack" aria-hidden="true">
              <span className="sunIcon">☀</span>
              <span className="moonIcon">☾</span>
              <span className="sunMoonKnob" />
            </span>
          </button>
        </nav>
      </header>

      <main>
        {isWork && <section className="hero" id="home-intro" data-reveal>
          <div className="heroLottie" aria-hidden="true"><DotLottieReact src="/animations/female-05.lottie" loop autoplay /></div>
          <div className="intro"><h1>Hey there, I&apos;m<br />Kubby Briggs.</h1><p>
            I&apos;m a Computer Science graduate who enjoys turning ideas into clear,
            engaging digital experiences through UX/UI design, prototyping and
            front-end development.
          </p></div>
        </section>}

        {isWork && <><div className="sectionLabel" data-reveal><span>FEATURED UX WORK</span></div>

          <section className="projects" id="work">
            {projects.map((project) => <article className="project" key={project.id} data-reveal>
              <div className={`projectImage image-${project.id}`}>{project.id === "cultural" ? <img className="culturalComposite" src="/portfolio/final-year-mockup.png" alt="Virtual International Student Day login and cultural stall discovery screens" /> : project.id === "market" ? <img className="marketComposite" src="/portfolio/student-marketplace-mockup.png" alt="LboroList login, marketplace home and item-detail screens displayed in phone mockups" /> : project.id === "support" ? <img className="supportComposite" src="/portfolio/feedback-extension-mockup.png" alt="ArtEase dashboard, extension request and critique hub displayed in phone mockups" /> : projectImages[project.id] ? <img src={projectImages[project.id]} alt={`${project.title} interface and design process`} /> : <ProjectArtwork id={project.id} />}</div>
              <div className="projectCopy"><h2>{project.title}</h2><h3>{project.subtitle}</h3><p className="role">{project.role}</p><p>{project.description}</p><small>{project.tools}</small>{project.id === "cultural" ? <a href="/projects/cultural" onClick={(event) => navigate(event, "/projects/cultural")}>VIEW PROJECT</a> : project.id === "support" ? <a href="/projects/support" onClick={(event) => navigate(event, "/projects/support")}>VIEW PROJECT</a> : project.id === "market" ? <a href="/projects/market" onClick={(event) => navigate(event, "/projects/market")}>VIEW PROJECT</a> : project.id === "chat" ? <a href="/projects/chat" onClick={(event) => navigate(event, "/projects/chat")}>VIEW PROJECT</a> : <a href={`mailto:kubbybriggs@gmail.com?subject=${encodeURIComponent(`Case study: ${project.title}`)}`}>VIEW PROJECT</a>}</div>
            </article>)}
          </section></>}

        {pathname === "/about" && (
          <section className="aboutPage" data-reveal>
            <div className="aboutPortrait">
              <img
                src="/profile/kubby-briggs.jpg"
                alt="Kubby Briggs"
              />
            </div>

            <div className="aboutContent">
              <p className="aboutLabel">ABOUT ME</p>

              <h1>
                I design thoughtful digital experiences and bring them to life
                through code.
              </h1>

              <div className="aboutStory">
                <p>
                  I&apos;m Kubby Briggs, a Computer Science graduate based in London
                  with experience across UX/UI design, front-end development and
                  mobile application development.
                </p>

                <p>
                  I work across user research, interface design, prototyping and
                  development. My technical background allows me to create designs
                  that are not only visually considered, but also accessible,
                  responsive and realistic to implement.
                </p>

                <p>
                  I enjoy simplifying complex journeys, creating clear interfaces and
                  turning early ideas into working digital products.
                </p>

                <p>
                  Outside digital design, I create original oil and acrylic paintings.
                  Painting has strengthened my understanding of colour, composition,
                  storytelling and attention to detail.
                </p>

                <div className="aboutActions">
                  <a
                    href="/work"
                    onClick={(event) => navigate(event, "/work")}
                  >
                    VIEW MY UX WORK
                  </a>

                  <a
                    href="/creative"
                    onClick={(event) => navigate(event, "/creative")}
                  >
                    EXPLORE MY ARTWORK
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
        {pathname === "/creative" && <section className="art artPage" id="art">
          <div className="sectionLabel"><span>OIL + ACRYLIC PAINTINGS</span></div>
          <div className="artIntro" data-reveal><h2>Creative work,<br />away from the screen.</h2><p>Painting gives me space to explore colour, texture and observation. This growing collection features photographs of my original oil and acrylic paintings.</p></div>
          <div className="gallery" data-reveal>
            <figure><img src="/artwork/artwork-01.jpg" alt="Acrylic painting of an orange cat resting beneath a starry night sky" /><figcaption>Cat Beneath the Stars <span>Acrylic on canvas</span></figcaption></figure>
            <figure><img src="/artwork/artwork-02.jpg" alt="Acrylic painting of a fox reading in bed beside a lamp" /><figcaption>The Bedtime Reader <span>Acrylic on canvas</span></figcaption></figure>
            <figure><img src="/artwork/artwork-03.jpg" alt="Acrylic painting of a black cat reading a newspaper among plants" /><figcaption>The Morning Edition <span>Acrylic on canvas</span></figcaption></figure>
          </div>
        </section>}
        {pathname === "/projects/cultural" && <article className="culturalCase">
          <a className="caseBack" href="/work" onClick={(event) => navigate(event, "/work")}>&larr; ALL UX PROJECTS</a>
          <section
            id="case-overview"
            className="culturalHero"
            data-reveal
          >
            <div>
              <p className="caseKicker">
                FINAL-YEAR PROJECT / UX/UI + FULL-STACK DEVELOPMENT
              </p>

              <h1>Virtual International Student Day</h1>

              <h2>
                A participatory cultural exchange that helps international students
                share stories, discover one another and feel represented.
              </h2>

              <p>
                I independently designed and developed a responsive web platform where
                students explore country stalls, publish multimedia cultural content and
                connect through reactions, comments, ratings and translation.
              </p>

              <div className="caseMeta">
                <span>
                  <b>ROLE</b>
                  Research, UX/UI &amp; Development
                </span>

                <span>
                  <b>STACK</b>
                  Next.js, Supabase, APIs
                </span>

                <span>
                  <b>CONTEXT</b>
                  Final-year dissertation project
                </span>
              </div>

              <a
                className="liveProjectCta"
                href="https://virtual-international-student-day.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="liveProjectIcon" aria-hidden="true">
                  ◉
                </span>

                <span className="liveProjectContent">
                  <small>LIVE PROJECT</small>

                  <strong>Explore the working platform</strong>

                  <span>
                    Open the complete Virtual International Student Day experience
                  </span>
                </span>

                <span className="liveProjectArrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <img
              src="/portfolio/final-year-mockup.png"
              alt="Virtual International Student Day login and cultural stall discovery screens"
            />
          </section>
          <section className="caseSnapshot" aria-label="Project snapshot" data-reveal><div><span>THE PROBLEM</span><p>Cultural information can feel fragmented and passive for international students.</p></div><div><span>MY ROLE</span><p>Independent research, UX/UI design and full-stack development.</p></div><div><span>DELIVERABLE</span><p>A responsive, working cultural-exchange platform and dissertation.</p></div><div className="snapshotOutcome"><span>KEY OUTCOME</span><p>Students can create, discover and engage with multimedia cultural stalls.</p></div></section>
          <nav className="caseJumpNav" aria-label="Final-year project sections"><span>CASE STUDY</span><div><a href="#case-overview">Overview</a><a href="#case-research">Research</a><a href="#case-process">Process</a><a href="#case-product">Final product</a><a href="#case-build">Build</a><a href="#case-testing">Testing</a><a href="#case-outcome">Outcome</a></div></nav>
          <section className="culturalProblem" data-reveal><p>THE OPPORTUNITY</p><h2>Turn cultural discovery from passive browsing into meaningful participation.</h2><div><p>International students often need to navigate a new academic environment while also trying to build belonging. Existing cultural platforms can fragment information, prioritise popular content and leave language barriers unresolved.</p><p>The project reframed International Student Day as an always-accessible digital experience: one where students are not only viewers, but contributors who can represent their own cultures.</p></div></section>

          <section className="culturalGoals" data-reveal><div className="caseSectionTitle"><p>01  /  PROJECT GOALS</p><h2>Six principles guided the experience</h2></div><div className="culturalGoalGrid"><div><span>01</span><h3>Inclusive by default</h3><p>Clear navigation, readable interfaces and accessible interaction patterns.</p></div><div><span>02</span><h3>Student-led stories</h3><p>Let students build and manage rich cultural stalls in their own voice.</p></div><div><span>03</span><h3>Easy discovery</h3><p>Search, sort, filter and random discovery prevent culture from becoming hard to find.</p></div><div><span>04</span><h3>Cross-language connection</h3><p>Translation supports conversation between students who speak different languages.</p></div><div><span>05</span><h3>Active participation</h3><p>Comments, ratings, likes and visitor counts make the experience feel alive.</p></div><div><span>06</span><h3>Built to continue</h3><p>A scalable structure allows new stalls and future academic cohorts to be added.</p></div></div></section>

          <section id="case-research" className="culturalResearch" data-reveal><div className="caseSectionTitle"><p>02  /  RESEARCH + METHOD</p><h2>Research uncovered a gap between cultural information and cultural connection.</h2></div><div className="culturalResearchGrid"><div><h3>Gap analysis</h3><p>I reviewed cultural exchange and student platforms against accessibility, cultural relevance, interactivity, inclusivity and suitability for university communities.</p></div><div><h3>Iterative approach</h3><p>The project moved through research, requirements, prototyping, implementation and evaluation in increments, allowing interface and technical decisions to evolve together.</p></div><div><h3>MVP focus</h3><p>The core release prioritised authentication, stall creation and management, discovery, multimedia content and social interaction.</p></div></div><div className="culturalInsight"><span>KEY INSIGHT</span><p>Belonging is not created by presenting more information. It grows when students can contribute, be seen and respond to each other.</p></div></section>

          <section id="case-process" className="culturalExploration" data-reveal><div className="caseSectionTitle"><p>03 / DESIGN EXPLORATION</p><h2>Iteration helped the cultural content become the focus.</h2><p className="sectionLead">I explored several visual directions before settling on the final system. Each round tested how far the environment could communicate celebration without competing with navigation, text or student-created stories.</p></div><div className="explorationStudy"><div className="explorationHeading"><span>01</span><div><h3>Showcase page evolution</h3><p>The layout stayed modular while the surrounding environment became calmer and more purposeful.</p></div></div><div className="explorationScreens threeUp"><figure><img src="/portfolio/cultural/exploration/showcase-early.png" alt="Early India showcase design with a detailed exhibition wall background" /><figcaption><b>Early direction</b><span>The environmental background created atmosphere, but competed with headings and cards.</span></figcaption></figure><figure><img src="/portfolio/cultural/exploration/showcase-refined.png" alt="Refined India showcase with a warm neutral background" /><figcaption><b>Refined</b><span>A flatter warm surface improved readability while keeping a celebratory tone.</span></figcaption></figure><figure className="finalScreen"><img src="/portfolio/cultural/exploration/showcase-final.png" alt="Final India showcase design using the teal interface system" /><figcaption><b>Final direction</b><span>The teal system creates stronger hierarchy and makes interactions easier to locate.</span></figcaption></figure></div><p className="explorationDecision"><b>Decision:</b> Reduce decorative scenery, strengthen contrast and let the cultural imagery carry the personality.</p></div><div className="explorationStudy"><div className="explorationHeading"><span>02</span><div><h3>Stall-discovery evolution</h3><p>The central stall metaphor remained recognisable while the environment and controls became more usable.</p></div></div><div className="explorationScreens threeUp"><figure><img src="/portfolio/cultural/exploration/discovery-early.png" alt="Early purple virtual stall discovery page" /><figcaption><b>Initial concept</b><span>A bold exhibition layout established the stall metaphor, but offered limited search support.</span></figcaption></figure><figure><img src="/portfolio/cultural/exploration/discovery-experiment.png" alt="Stall discovery experiment using a sports hall floor" /><figcaption><b>Environment test</b><span>The sports-hall setting felt connected to campus, but court markings distracted from stalls.</span></figcaption></figure><figure className="finalScreen"><img src="/portfolio/cultural/exploration/discovery-final.png" alt="Final stall discovery page using a subtle wooden floor" /><figcaption><b>Final direction</b><span>A quieter wooden surface keeps warmth while search, sorting and filters support discovery.</span></figcaption></figure></div><p className="explorationDecision"><b>Decision:</b> Keep the physical-event metaphor, then simplify the environment and add practical discovery controls.</p></div><div className="explorationStudy loginStudy"><div className="explorationHeading"><span>03</span><div><h3>Login direction</h3><p>The entrance needed to communicate who the experience was for before asking for credentials.</p></div></div><div className="explorationScreens twoUp"><figure><img src="/portfolio/cultural/exploration/login-early.png" alt="Early login concept with an outdoor university illustration" /><figcaption><b>Explored</b><span>The campus scene felt welcoming, but could have represented almost any student service.</span></figcaption></figure><figure className="finalScreen"><img src="/portfolio/cultural/login.png" alt="Final International Student Day login page showing a diverse student group" /><figcaption><b>Selected</b><span>The diverse group and event message establish cultural exchange immediately.</span></figcaption></figure></div><p className="explorationDecision"><b>Decision:</b> Use imagery that communicates cultural participation, not only a general university setting.</p></div><aside className="explorationTakeaway"><span>ITERATION TAKEAWAY</span><p>Visual storytelling was most effective when it supported the task. I reduced decorative backgrounds, strengthened contrast and kept student-created cultural content at the centre of the experience.</p></aside></section>
          <section className="culturalAuth" data-reveal><div className="caseSectionTitle"><p>04 / ONBOARDING</p><h2>A welcoming entrance with a clear path for visitors and stall managers</h2></div><div className="culturalImagePair"><figure><img src="/portfolio/cultural/login.png" alt="International Student Day login screen" /><figcaption><b>Returning students</b><span>Simple authentication with recovery and registration routes.</span></figcaption></figure><figure><img src="/portfolio/cultural/signup.png" alt="International Student Day account creation screen" /><figcaption><b>New contributors</b><span>Account creation introduces the stall-manager role and represented country.</span></figcaption></figure></div></section>

          <section id="case-product" className="culturalHome" data-reveal><div className="caseSectionTitle"><p>05 / ORIENTATION</p><h2>The home screen explains the event before asking students to explore.</h2></div><img className="culturalFullImage" src="/portfolio/cultural/home.png" alt="Virtual International Student Day home page with event introduction, instructions and stall previews" /><div className="culturalAnnotations"><div><b>01</b><p>A concise introduction makes the purpose of the experience immediately clear.</p></div><div><b>02</b><p>A three-step guide reduces uncertainty for first-time visitors.</p></div><div><b>03</b><p>Popular and preview stalls create an obvious next action without overwhelming the page.</p></div></div></section>

          <section className="culturalDiscovery" data-reveal><div className="caseSectionTitle"><p>06 / DISCOVER + LEARN</p><h2>Move from an overview of the community into a detailed cultural story.</h2></div><div className="culturalImagePair discoveryPair"><figure><img src="/portfolio/cultural/explore-stalls.png" alt="Explore stalls page with country booths, search, sort and filter controls" /><figcaption><b>Explore stalls</b><span>Country-led browsing supported by search, sorting and filters.</span></figcaption></figure><figure><img src="/portfolio/cultural/india-showcase.png" alt="India cultural showcase featuring traditions, events, recipes, food, music, fashion and language" /><figcaption><b>India showcase</b><span>A modular story combining traditions, events, food, music, fashion and language.</span></figcaption></figure></div></section>

          <section className="culturalContributor" data-reveal><div className="caseSectionTitle"><p>07 / CONTRIBUTOR JOURNEY</p><h2>A structured editor helps students create rich content without needing technical knowledge.</h2></div><div className="contributorLayout"><img src="/portfolio/cultural/create-stall.png" alt="Create a cultural stall screen with country details and optional content sections" /><div><span>CREATE</span><h3>Start with identity, then build the story</h3><p>Students choose a country, add a title and description, upload a flag or cover image, then select only the cultural sections that are relevant.</p><ul><li>Traditions and events</li><li>Recipes and local food</li><li>Music, dance, fashion and language</li><li>Fun facts and custom sections</li></ul></div></div><div className="contributorLayout reverse"><img src="/portfolio/cultural/manage-stall.png" alt="Manage cultural stall screen with editable content modules" /><div><span>MANAGE</span><h3>The same mental model continues after publishing</h3><p>The management view mirrors the creation structure. Contributors can return to individual modules, update details or remove the stall without relearning the interface.</p></div></div></section>

          <section className="culturalSystem" data-reveal><div className="caseSectionTitle"><p>09 / DESIGN SYSTEM</p><h2>A calm teal system supports colourful cultural content.</h2></div><img src="/portfolio/cultural/colour-system.png" alt="Virtual International Student Day colour palette with teal and neutral colour tokens" /><div className="culturalSystemNotes"><div><h3>Casal + Sea</h3><p>Dark and mid teals establish navigation, trust and clear interactive states.</p></div><div><h3>Fountain Blue</h3><p>A brighter accent brings warmth and visibility to selected actions.</p></div><div><h3>Light surfaces</h3><p>Edge Water, Aqua Squeeze and Seashell keep dense content readable and spacious.</p></div></div></section>

          <section id="case-build" className="culturalTech" data-reveal><div className="caseSectionTitle"><p>09 / TECHNICAL IMPLEMENTATION</p><h2>Design decisions carried through into a working full-stack product.</h2></div><div className="architecture"><div><span>INTERFACE</span><h3>Next.js / React</h3><p>Responsive screens, reusable modules, navigation and interactive states.</p></div><i>&rarr;</i><div><span>APPLICATION</span><h3>API routes</h3><p>Authentication, content actions and translation requests.</p></div><i>&rarr;</i><div><span>DATA</span><h3>Supabase</h3><p>Profiles, stalls, sections, comments, likes, ratings and visits.</p></div><i>+</i><div><span>SERVICE</span><h3>Translation API</h3><p>Cross-language access to student-created cultural content.</p></div></div></section>

          <section className="culturalDemo" data-reveal><div className="caseSectionTitle"><p>10 / DEMO + PRESENTATION</p><h2>I presented the working platform as a complete student journey.</h2></div><div className="culturalDemoLayout"><div className="culturalDemoVisual"><p className="demoEyebrow">FINAL PROJECT DEMONSTRATION</p><h3>From cultural discovery to active participation.</h3><p>The presentation connected the project aims, proposed solution and working product, then considered how the platform could support International Student Day at Loughborough and continue beyond the degree.</p><div className="demoTags"><span>Working prototype</span><span>University use</span><span>External feedback</span></div></div><div className="culturalDemoSteps"><p className="demoIntro">The live walkthrough followed the same path a student would take, keeping the demonstration focused on outcomes rather than isolated screens.</p><ol><li><span>01</span><div><h3>Enter and understand</h3><p>Introduce the platform's purpose, sign in and orient visitors through the event home page.</p></div></li><li><span>02</span><div><h3>Create and contribute</h3><p>Build a country stall, choose cultural sections and manage published content.</p></div></li><li><span>03</span><div><h3>Explore and connect</h3><p>Discover stalls, open a cultural showcase and use social and translation features to engage.</p></div></li></ol></div></div></section>
          <section className="culturalAccessibility" data-reveal><div><p className="caseKicker">11 / ACCESSIBILITY + SUPPORT</p><h2>Help stays part of the product, not an afterthought.</h2><p>The help centre groups guidance by getting started, creating a stall, interacting with others, troubleshooting, accessibility and translation. This gives both visitors and contributors a place to recover when they are unsure.</p></div><img src="/portfolio/cultural/help.png" alt="Help centre organised into onboarding, stall creation, interaction, troubleshooting and accessibility topics" /></section>

          <section id="case-testing" className="culturalTesting" data-reveal><div className="caseSectionTitle"><p>12 / TESTING + EVALUATION</p><h2>Evaluation covered the complete journey, not isolated screens.</h2></div><div className="testGrid"><div><span>FUNCTIONAL</span><h3>Core workflow checks</h3><p>Authentication, access control, stall management, exploration, filtering, interactions, media and translation.</p></div><div><span>USABILITY</span><h3>Representative tasks</h3><p>Create an account, discover stalls, view multimedia content and interact through comments, likes and ratings.</p></div><div><span>PERFORMANCE</span><h3>Measured responses</h3><p>Typical API requests reached 200-400ms; uploads completed in 1-2s; translation requests took approximately 0.8-1.5s.</p></div></div></section>

          <section id="case-outcome" className="culturalReflection" data-reveal><div><p>13 / REFLECTION</p><h2>What I learned</h2></div><div><p>This project brought research, product design and software development into one sustained piece of work. The strongest lesson was that inclusion must shape the product structure-not be added as a final visual layer.</p><p>Designing both the visitor and contributor journeys also showed me how interface clarity, database structure and content flexibility affect one another.</p><h3>Future opportunities</h3><ul><li>Broader usability testing with international student groups.</li><li>More robust moderation and trust controls for community content.</li><li>Expanded accessibility auditing and assistive-technology testing.</li><li>Live events, richer media and more personalised discovery.</li></ul><a href="/work" onClick={(event) => navigate(event, "/work")}>BACK TO ALL UX WORK &rarr;</a></div></section>
        </article>}
        {pathname === "/projects/chat" && <article className="chatCase">
          <a className="caseBack" href="/work" onClick={(event) => navigate(event, "/work")}>&larr; ALL UX PROJECTS</a>
          <section id="chat-overview" className="chatCaseHero" data-reveal><div><p className="caseKicker">YEAR 2 TEAM PROJECT  /  PRODUCTIVITY &amp; KNOWLEDGE MANAGEMENT</p><h1>Make-It-All Chat</h1><h2>The communication subsystem for a team-built workplace productivity platform.</h2><p>Created as part of a collaborative university project, this desktop chat experience helps employees move between group discussions and direct messages while keeping people, files and conversation context visible.</p><div className="caseMeta"><span><b>MY FOCUS</b>Chat UX/UI, components and prototyping</span><span><b>TEAM CONTEXT</b>Collaborative design and web implementation</span><span><b>COURSEWORK</b>COB290 Team Projects, Part 2</span></div></div><img src="/portfolio/group-chat-platform.png" alt="Purple Make-It-All group chat interface presented inside a desktop browser" /></section>

          <section className="caseSnapshot" aria-label="Make-It-All Chat project snapshot" data-reveal><div><span>THE BRIEF</span><p>Extend a team prototype into a working productivity and knowledge-management web system.</p></div><div><span>MY CONTRIBUTION</span><p>Chat UX/UI, reusable components, interaction states and the Figma prototype.</p></div><div><span>TEAM DELIVERY</span><p>A dynamic website, GitHub source code, technical report and live demonstration.</p></div><div className="snapshotOutcome"><span>CHAT OUTCOME</span><p>A consistent group and direct-messaging subsystem designed for implementation.</p></div></section><nav className="caseJumpNav" aria-label="Make-It-All Chat case study sections"><span>CASE STUDY</span><div><a href="#chat-overview">Overview</a><a href="#chat-brief">Brief</a><a href="#chat-iterations">Iterations</a><a href="#chat-structure">Structure</a><a href="#chat-workflows">Workflows</a><a href="#chat-prototype">Prototype</a><a href="#chat-build">Team build</a><a href="#chat-system">System</a><a href="#chat-outcome">Outcome</a></div></nav><section id="chat-brief" className="chatChallenge" data-reveal><p>00 / TEAM PROJECT BRIEF</p><h2>Turn the prototype into a working system for a client company.</h2><div><p>The coursework centred on a team-built productivity and knowledge-management platform. Part 2 required us to implement the prototype presented to users in Part 1, including agreed changes raised during the earlier demonstration.</p><p>The wider team developed the dynamic website using HTML, CSS and JavaScript with PHP and MySQL, coordinated work through GitHub and GCP, and prepared a live demonstration plus a system-design and implementation report.</p></div></section>

          <section id="chat-iterations" className="chatIterations" data-reveal>
            <div className="iterationIntro"><p>01 / DESIGN ITERATIONS</p><div><h2>Testing density, colour and selected states</h2><p>I kept the four-column structure consistent while refining how quickly users could scan conversations and understand the active state.</p></div></div>
            <div className="chatIterationGrid">
              <figure><img loading="lazy" src="/portfolio/chat/iterations/early-compact-purple.png" alt="Early compact purple group chat layout" /><figcaption><b>01 / Early structure</b><span>A compact first pass established the navigation, conversation, message and details areas.</span></figcaption></figure>
              <figure><img loading="lazy" src="/portfolio/chat/iterations/refined-purple.png" alt="Refined purple group chat layout" /><figcaption><b>02 / Spacing refinement</b><span>More breathing room and clearer selection states improved hierarchy across the workspace.</span></figcaption></figure>
              <figure><img loading="lazy" src="/portfolio/chat/iterations/teal-theme-test.png" alt="Teal theme group chat iteration" /><figcaption><b>03 / Theme exploration</b><span>A calmer teal palette tested whether the system could change tone without changing behaviour.</span></figcaption></figure>
              <figure><img loading="lazy" src="/portfolio/chat/iterations/resolved-teal.png" alt="Resolved teal group chat iteration" /><figcaption><b>04 / Resolved states</b><span>Conversation cards, messages and active controls were unified into a more consistent visual system.</span></figcaption></figure>
            </div>
            <p className="iterationTakeaway"><b>Key decision:</b> preserve a predictable layout, then use spacing, contrast and colour to communicate state.</p>
          </section>
          <section id="chat-structure" className="chatAnatomy" data-reveal><div className="caseSectionTitle"><p>02 / INFORMATION ARCHITECTURE</p><h2>Four areas, each with a clear responsibility</h2></div><div className="anatomyGrid"><div><span>01</span><h3>Product navigation</h3><p>A compact rail provides persistent access to chat and the wider workplace tools.</p></div><div><span>02</span><h3>Conversation list</h3><p>Direct and group tabs, search, previews, timestamps and unread badges support quick scanning.</p></div><div><span>03</span><h3>Active conversation</h3><p>Messages remain the visual focus, supported by participant context and a persistent composer.</p></div><div><span>04</span><h3>Details panel</h3><p>Members, media, shared files and notification controls stay accessible without covering the chat.</p></div></div><img className="chatWideImage" src="/portfolio/chat/group-chat-purple.png" alt="Full purple group chat interface showing navigation, conversations, messages and group information" /></section>

          <section className="chatModes" data-reveal><div className="caseSectionTitle"><p>03 / ADAPTABLE VISUAL SYSTEM</p><h2>One component system, two interface themes</h2></div><div className="modeCompare"><figure><img src="/portfolio/chat/group-chat-purple.png" alt="Purple theme group chat screen" /><figcaption><b>Purple theme</b><span>Expressive, high-contrast workspace</span></figcaption></figure><figure><img src="/portfolio/chat/group-chat-cyan.png" alt="Cyan theme group chat screen" /><figcaption><b>Cyan theme</b><span>Calmer alternative with the same hierarchy</span></figcaption></figure></div><p className="modeNote">The layout and reusable components remain consistent while the colour tokens change. This demonstrates how a product can support visual preference without redesigning its interaction model.</p></section>

          <section id="chat-workflows" className="chatFlow" data-reveal><div className="caseSectionTitle"><p>04 / MESSAGING WORKFLOWS</p><h2>From finding a person to creating a group</h2></div><div className="flowCopy"><div><span>START A DIRECT CHAT</span><p>Search for a colleague, select their name and begin a focused one-to-one conversation.</p></div><div><span>CREATE A GROUP</span><p>Name the group, choose participants and confirm creation while keeping the selected members visible.</p></div></div><img className="chatFlowImage" src="/portfolio/chat/create-chat-flow.png" alt="New chat and new group creation screens" /></section>

          <section id="chat-prototype" className="chatPrototype" data-reveal><div className="caseSectionTitle"><p>05 / INTERACTIVE PROTOTYPE</p><h2>Making the intended behaviour clear before implementation</h2></div><div className="prototypeFrame"><video controls autoPlay muted loop playsInline preload="metadata" aria-label="Group chat interactive prototype walkthrough"><source src="/portfolio/chat/group-chat-prototype.mp4" type="video/mp4" />Your browser does not support embedded video.</video></div><div className="prototypeCaption"><span>FIGMA PROTOTYPE</span><p>The walkthrough communicates conversation navigation, selected states and messaging behaviour to the team more clearly than static screens alone, supporting discussion before the web build.</p></div></section>

          <section id="chat-build" className="chatImplementation chatAnatomy" data-reveal><div className="caseSectionTitle"><p>06 / FROM PROTOTYPE TO TEAM BUILD</p><h2>Design decisions prepared for a collaborative implementation</h2></div><div className="anatomyGrid"><div><span>01</span><h3>Shared specification</h3><p>The Figma screens documented layout, states and interaction patterns for the chat subsystem.</p></div><div><span>02</span><h3>Dynamic web stack</h3><p>The coursework implementation used HTML, CSS and JavaScript with PHP and a MySQL database.</p></div><div><span>03</span><h3>Team coordination</h3><p>GitHub supported shared source control and visible contributions across the development team.</p></div><div><span>04</span><h3>Demonstration</h3><p>The completed system was presented as a working product, with design and implementation decisions explained.</p></div></div><p className="iterationTakeaway"><b>My contribution:</b> I focused on the chat experience - its information hierarchy, reusable interface patterns, visual states and prototype - within the wider team product.</p></section>

          <section className="directSection" data-reveal><div className="caseSectionTitle"><p>07 / DIRECT MESSAGES</p><h2>A focused experience for one-to-one communication</h2></div><div className="directLayout"><img src="/portfolio/chat/direct-message.png" alt="Direct message conversation with Alex Miller and contact details panel" /><div><h3>Consistent where it matters</h3><p>The direct-message view preserves the same conversation list, message composer and supporting details pattern used by group chat. This reduces relearning when switching modes.</p><ul><li>Presence indicators communicate availability.</li><li>Unread badges highlight conversations requiring attention.</li><li>Contact information and notification controls remain visible.</li><li>Shared media and files stay attached to the conversation context.</li></ul></div></div></section>

          <section className="chatSidebarStudy" data-reveal>
            <div className="caseSectionTitle"><p>08 / SIDEBAR EXPLORATION</p><h2>Finding the right balance between space and clarity</h2></div>
            <div className="sidebarStudyLayout">
              <img loading="lazy" src="/portfolio/chat/sidebar-exploration.png" alt="Compact and expanded Make-It-All sidebar explorations in purple and teal" />
              <div className="sidebarDecisions">
                <div><span>COMPACT RAIL</span><h3>More room for conversation</h3><p>The icon-only state protects horizontal space and keeps the most-used destinations available.</p></div>
                <div><span>EXPANDED MENU</span><h3>More clarity when needed</h3><p>Labels reduce reliance on icon recognition and reveal the wider workplace structure.</p></div>
                <div><span>FINAL DIRECTION</span><h3>Progressive disclosure</h3><p>I retained the compact rail as the default and explored an expanded state for users who need more context.</p></div>
              </div>
            </div>
            <div className="sidebarRationale"><span>WHY IT MATTERS</span><p>The selected approach balances workspace efficiency with discoverability across both visual themes.</p></div>
          </section>

          <section id="chat-system" className="chatSystem" data-reveal><div className="caseSectionTitle"><p>09 / DESIGN SYSTEM</p><h2>Colour with a functional purpose</h2></div><img src="/portfolio/chat/colour-system.png" alt="Purple and cyan colour systems with named swatches and hexadecimal values" /><div className="systemNotes"><div><h3>Primary colours</h3><p>Define navigation, active controls and sent messages while establishing each theme's identity.</p></div><div><h3>Secondary colours</h3><p>Separate conversation surfaces and provide clear selected, hover and supporting states.</p></div><div><h3>Accent colours</h3><p>Cerise highlights notifications, while neutral greys support readable text and inactive elements.</p></div></div></section>

          <section className="chatComponents" data-reveal><div className="caseSectionTitle"><p>10 / REUSABLE PATTERNS</p><h2>Components support consistency across every conversation</h2></div><div className="componentGrid"><div><i className="componentAvatar">LM</i><h3>Avatar & presence</h3><p>Identity, initials and status remain recognisable at different sizes.</p></div><div><i className="componentBadge">3</i><h3>Unread state</h3><p>Badges add urgency without changing the conversation structure.</p></div><div><i className="componentBubble">Looks great - nice work!</i><h3>Message bubble</h3><p>Alignment and colour distinguish sent and received messages.</p></div><div><i className="componentInput">Type a message... <b>&#10148;</b></i><h3>Message composer</h3><p>A persistent input keeps the primary action easy to locate.</p></div></div></section>

          <section id="chat-outcome" className="chatReflection" data-reveal><div><p>11 / OUTCOME + REFLECTION</p><h2>Designing one subsystem within a larger team product</h2></div><div><p>This project strengthened my ability to design within a shared product rather than in isolation. The chat experience had to fit the wider Make-It-All platform, communicate clearly enough for teammates to implement, and remain consistent across group and direct conversations.</p><p>It also gave me practical experience of a team software workflow: responding to a client-style brief, iterating after a demonstration, coordinating through shared source control and presenting a working web system alongside its design rationale.</p><h3>What I would improve next</h3><ul><li>Run task-based usability tests on conversation switching and group creation.</li><li>Document empty, loading, offline and error states before development.</li><li>Complete a keyboard-navigation and colour-contrast audit.</li><li>Pair design tokens more directly with the implemented CSS component library.</li></ul><a href="/work" onClick={(event) => navigate(event, "/work")}>BACK TO ALL UX WORK &rarr;</a></div></section>
        </article>}
        {pathname === "/projects/market" && <article className="marketCase">
          <a className="caseBack" href="/work" onClick={(event) => navigate(event, "/work")}>&larr; ALL UX PROJECTS</a>
          <section id="market-overview" className="marketHero" data-reveal><div><p className="caseKicker">MOBILE APPLICATION DEVELOPMENT</p><h1>LboroList</h1><h2>A safer student marketplace for buying, selling and swapping within the Loughborough community.</h2><p>LboroList is a native Android marketplace designed for the Loughborough student community. It supports product discovery, listings, direct messages, item swaps and safer handovers through recommended campus locations.</p><div className="caseMeta"><span><b>ROLE</b>UX/UI Design & Android Development</span><span><b>PLATFORM</b>Android phones and tablets</span><span><b>PROJECT</b>Year 2 mobile development project</span></div></div><img src="/portfolio/student-marketplace-mockup.png" alt="LboroList login, marketplace home and item-detail screens displayed in phone mockups" /></section>

          <section className="caseSnapshot" aria-label="LboroList project snapshot" data-reveal><div><span>THE OPPORTUNITY</span><p>Make local second-hand trading safer and more useful for students.</p></div><div><span>MY ROLE</span><p>UX/UI design and native Android development.</p></div><div><span>DELIVERABLE</span><p>A connected Kotlin prototype tested in the Android emulator.</p></div><div className="snapshotOutcome"><span>KEY OUTCOME</span><p>A marketplace journey covering discovery, listings, swaps, messaging and meet-ups.</p></div></section><nav className="caseJumpNav" aria-label="LboroList case study sections"><span>CASE STUDY</span><div><a href="#market-overview">Overview</a><a href="#market-users">Users</a><a href="#market-process">Process</a><a href="#market-journey">Journey</a><a href="#market-product">Screens</a><a href="#market-build">Build</a><a href="#market-outcome">Outcome</a></div></nav><section className="marketProblem" data-reveal><p>THE OPPORTUNITY</p><h2>Make second-hand trading feel local, useful and safe.</h2><div><p>Students regularly need short-term essentials such as textbooks, kitchenware, electronics and furniture. Generic marketplaces can make identity, collection and negotiation feel uncertain.</p><p>LboroList narrows the experience to one university community. Verified email access, campus meet-up locations and direct messaging create a clearer framework for exchanging goods.</p></div></section>

          <section id="market-users" className="marketAudience" data-reveal><div className="caseSectionTitle"><p>01  /  USERS & VALUE</p><h2>Designed around student life</h2></div><div className="valueGrid"><div><span>BUY</span><h3>Find affordable essentials</h3><p>Browse nearby listings, search by item and filter by category, price or date.</p></div><div><span>SELL</span><h3>Give unused items a second life</h3><p>Create a listing with images and details, then track its status from a personal profile.</p></div><div><span>SWAP</span><h3>Exchange without spending</h3><p>Propose an item swap, negotiate in chat and agree on a convenient campus location.</p></div></div></section>

          <section id="market-process" className="marketOrigin" data-reveal><div className="caseSectionTitle"><p>02  /  IDENTITY + ONBOARDING</p><h2>From the proposed Swapboro concept to LboroList</h2></div><div className="nameEvolution"><div><span>INITIAL PROPOSAL</span><h3>Swapboro</h3><p>The first name communicated the product's swapping feature and its connection to Loughborough. It was useful for establishing the concept, but placed too much emphasis on swapping when the app also supported buying and selling.</p></div><i>&rarr;</i><div><span>FINAL DIRECTION</span><h3>LboroList</h3><p>The new name is shorter, more flexible and directly connected to the university community. "List" better represents the complete marketplace: discover, buy, sell or swap.</p></div></div><div className="entryProcess"><figure className="splashVideoFigure"><video controls autoPlay muted loop playsInline preload="metadata" aria-label="Animated LboroList splash screen showing the logo reveal"><source src="/portfolio/market/lborolist-splash.webm" type="video/webm" />Your browser does not support embedded video.</video><figcaption><b>Animated splash sequence</b><span>The interface builds from a neutral loading state into the LboroList brand, creating a short transition before onboarding and sign-in.</span></figcaption></figure><figure><img loading="lazy" src="/portfolio/market/onboarding-process.png" alt="Three early Swapboro onboarding screens explaining buying, selling and safer campus meetings" /><figcaption><b>Splash and onboarding sequence</b><span>Three lightweight screens introduce the original Swapboro proposition, explain listing items and reassure students about recommended campus exchange zones.</span></figcaption></figure></div><div className="originNote"><span>DESIGN EVOLUTION</span><p>I kept the onboarding screens as evidence of the original proposal while presenting LboroList as the final product name. This makes the change in direction visible instead of hiding an important design decision.</p></div></section>

          <section id="market-journey" className="marketJourney" data-reveal><div className="caseSectionTitle"><p>03  /  CORE EXPERIENCE</p><h2>One connected marketplace journey</h2></div><div className="journeyFlow"><div><b>01</b><span>Verify university email</span></div><i>&rarr;</i><div><b>02</b><span>Discover or post an item</span></div><i>&rarr;</i><div><b>03</b><span>Message and negotiate</span></div><i>&rarr;</i><div><b>04</b><span>Meet safely on campus</span></div></div><div className="featureList"><div><h3>Discovery</h3><p>Home listings, categories, search, filters, saved items and notification updates.</p></div><div><h3>Listings</h3><p>Item photography, descriptions, prices, sale-or-swap choices and social sharing.</p></div><div><h3>Communication</h3><p>Real-time buyer and seller messaging to negotiate and arrange collection.</p></div><div><h3>Trust</h3><p>University-only registration and predefined campus meet-up points supported by Maps.</p></div></div></section>

          <section id="market-product" className="marketScreens" data-reveal><div className="caseSectionTitle"><p>04 / DESIGNED + DEVELOPED SCREENS</p><h2>From first launch to a safer campus exchange</h2></div><p>The final interface expands the original proposal into connected journeys for onboarding, discovery, creating a listing, swapping items, messaging and arranging a meet-up.</p><div className="marketFlowBlock"><div className="marketFlowIntro"><span>FLOW 01</span><div><h3>Join and discover</h3><p>Onboarding establishes the student-only value proposition before login. The home and search experiences then organise listings by category, recency and popularity.</p></div></div><div className="marketScreenGrid three"><figure><img loading="lazy" src="/portfolio/market/login.png" alt="LboroList university login screen" /><figcaption>University login</figcaption></figure><figure><img loading="lazy" src="/portfolio/market/home.png" alt="LboroList home screen with categories and recent listings" /><figcaption>Marketplace home</figcaption></figure><figure><img loading="lazy" src="/portfolio/market/search.png" alt="LboroList search screen with recent searches and categories" /><figcaption>Search and categories</figcaption></figure></div></div><div className="marketFlowBlock"><div className="marketFlowIntro"><span>FLOW 02</span><div><h3>List and evaluate an item</h3><p>Sellers can upload photography, describe condition, choose a category, set a price and attach a recommended meet-up location. Buyers see the information needed to decide whether to purchase or propose a swap.</p></div></div><div className="marketScreenGrid two"><figure><img loading="lazy" src="/portfolio/market/post-listing.png" alt="LboroList form for posting an item listing" /><figcaption>Create a listing</figcaption></figure><figure><img loading="lazy" src="/portfolio/market/item-detail.png" alt="LboroList tennis rackets item detail page" /><figcaption>Item details</figcaption></figure></div></div><div className="marketFlowBlock"><div className="marketFlowIntro"><span>FLOW 03</span><div><h3>Negotiate and meet safely</h3><p>The exchange flow supports cash, swaps or a combination of both. Conversations stay linked to listings, while mapped campus points give students a more predictable place to meet.</p></div></div><div className="marketScreenGrid three"><figure><img loading="lazy" src="/portfolio/market/propose-swap.png" alt="LboroList swap proposal screen" /><figcaption>Propose a swap</figcaption></figure><figure><img loading="lazy" src="/portfolio/market/messages.png" alt="LboroList marketplace message list" /><figcaption>Listing messages</figcaption></figure><figure><img loading="lazy" src="/portfolio/market/meetup-map.png" alt="LboroList campus meet-up location map" /><figcaption>Safer meet-up planning</figcaption></figure></div></div></section>

          <section id="market-build" className="marketTech" data-reveal><div className="caseSectionTitle"><p>05  /  BUILD + TEST</p><h2>Turning the proposal into an Android prototype</h2></div><div className="developmentJourney"><div><span>01  /  PROPOSE</span><h3>Define the product</h3><p>I began with the coursework proposal, identifying the student problem, core features, user journeys and a realistic technical approach.</p></div><i>&rarr;</i><div><span>02  /  DESIGN</span><h3>Wireframe the flows</h3><p>I mapped onboarding, product discovery, listing creation, item swaps, messages and meet-up planning before development.</p></div><i>&rarr;</i><div><span>03  /  CODE</span><h3>Build in Kotlin</h3><p>I translated the wireframes into a native Android application using Kotlin and Android Studio, creating the screens, navigation and interface behaviour.</p></div><i>&rarr;</i><div><span>04  /  SIMULATE</span><h3>Test in the emulator</h3><p>I ran the application in the Android emulator to move through the coursework flows, review screen behaviour and check how the interface worked as a connected experience.</p></div></div><div className="techGrid lboroTech"><div><span>LANGUAGE</span><h3>Kotlin</h3><p>Used to implement the mobile interface, screen logic and interaction behaviour.</p></div><div><span>DEVELOPMENT</span><h3>Android Studio</h3><p>Used to structure the application, build the screens and manage the Android project.</p></div><div><span>INTERFACE</span><h3>Android layouts</h3><p>Converted the Figma and wireframe decisions into responsive mobile layouts and reusable visual patterns.</p></div><div><span>NAVIGATION</span><h3>Connected journeys</h3><p>Linked discovery, listing details, swap proposals, messages and meet-up selection into one product flow.</p></div><div><span>TESTING</span><h3>Android emulator</h3><p>Simulated the application on an Android device to inspect navigation, content fit and interaction states.</p></div><div><span>COURSEWORK OUTCOME</span><h3>Working prototype</h3><p>Delivered the designed marketplace concept as a coded mobile experience rather than only a set of static screens.</p></div></div></section>

          <section id="market-outcome" className="marketReflection marketOutcome" data-reveal><div><p>06  /  OUTCOME + REFLECTION</p><h2>From an early idea to a simulated Android experience.</h2></div><div><p>This project started as the Swapboro proposal: a student marketplace centred strongly on exchanging items. Through wireframing and interface development, the concept expanded to cover buying, selling, searching, messaging and safer campus handovers, leading to the broader LboroList identity.</p><p>After planning the flows and creating the wireframe prototypes, I coded the application in Kotlin using Android Studio. I then used the Android emulator to test the screens as a connected coursework experience and identify where navigation, spacing and content needed refinement.</p><div className="outcomeStatement"><span>WHAT THIS DEMONSTRATES</span><p>My ability to carry a mobile product from problem definition and visual design through to native development and simulated testing.</p></div><h3>What I would improve next</h3><ul><li>Test the coded app with Loughborough students rather than relying only on simulated device testing.</li><li>Refine accessibility, responsive layouts and system feedback.</li><li>Add stronger reporting, moderation and transaction-status features.</li><li>Develop a production-ready data and authentication layer.</li></ul><a href="/work" onClick={(event) => navigate(event, "/work")}>BACK TO ALL UX WORK &rarr;</a></div></section>
        </article>}
        {pathname === "/projects/support" && <article className="hciCase">
          <a className="caseBack" href="/work" onClick={(event) => navigate(event, "/work")}>&larr; ALL UX PROJECTS</a>
          <section id="hci-overview" className="hciHero" data-reveal>
            <div><p className="caseKicker">HCI CASE STUDY  /  MOBILE UX/UI</p><h1>ArtEase</h1><h2>Academic support designed around the emotional realities of Art & Design students.</h2><p>ArtEase brings extension requests, critique sharing and tutor feedback into one supportive mobile experience-reducing the uncertainty and cognitive load created by scattered university systems.</p><div className="caseMeta"><span><b>ROLE</b>UX Research, UX/UI Design, Prototyping</span><span><b>TOOLS</b>Figma, Paper Prototypes, Usability Testing</span><span><b>PROJECT</b>Individual HCI coursework</span></div></div>
            <img src="/portfolio/feedback-extension-mockup.png" alt="Three ArtEase mobile screens showing the dashboard, extension request and critique hub" />
          </section>

          <section
            className="caseSnapshot"
            aria-label="ArtEase project snapshot"
            data-reveal
          >
            <div>
              <span>THE CHALLENGE</span>
              <p>Reduce uncertainty around stressful academic support tasks.</p>
            </div>

            <div>
              <span>MY ROLE</span>
              <p>UX research, interaction design, prototyping and usability evaluation.</p>
            </div>

            <div>
              <span>DELIVERABLE</span>
              <p>A tested mobile prototype for extensions, critique and tutor feedback.</p>
            </div>

            <div className="snapshotOutcome">
              <span>KEY OUTCOME</span>
              <p>Clearer journeys that support confidence as well as task completion.</p>
            </div>
          </section>

          <nav
            className="caseJumpNav"
            aria-label="ArtEase case study sections"
          >
            <span>CASE STUDY</span>

            <div>
              <a href="#hci-overview">Overview</a>
              <a href="#hci-research">Research</a>
              <a href="#hci-definition">Definition</a>
              <a href="#hci-flows">Flows</a>
              <a href="#hci-iteration">Iteration</a>
              <a href="#hci-testing">Testing</a>
              <a href="#hci-outcome">Outcome</a>
            </div>
          </nav>

          <section className="caseSummary" data-reveal>
            <p>THE CHALLENGE</p>

            <h2>
              Academic support systems work functionally—but often ignore how students
              feel when they need them most.
            </h2>

            <div>
              <p>
                Art &amp; Design students balance studio work, dissertations, critiques
                and deadlines. Research showed that extension processes felt formal and
                confusing, critique sessions created anxiety, and rotating tutors
                produced feedback that was difficult to organise or compare.
              </p>

              <p>
                The design question became:{" "}
                <em>
                  How might a mobile support tool help students handle difficult
                  academic tasks with more clarity, confidence and control?
                </em>
              </p>
            </div>
          </section>

          <section
            id="hci-research"
            className="caseResearch"
            data-reveal
          >
            <div className="caseSectionTitle">
              <p>01 / DISCOVERY</p>
              <h2>Researching the whole student experience</h2>
            </div>

            <div className="researchMethods">
              <div>
                <strong>4</strong>
                <span>student interviews</span>
              </div>

              <div>
                <strong>3</strong>
                <span>core usability tasks</span>
              </div>

              <div>
                <strong>2</strong>
                <span>paper prototype rounds</span>
              </div>

              <div>
                <strong>4</strong>
                <span>final test participants</span>
              </div>
            </div>

            <div className="researchCopy">
              <p>
                I combined interviews with Art &amp; Design students, informal
                conversations with studio peers, observations during studio sessions and
                desk research into existing university platforms.
              </p>

              <ul>
                <li>
                  Extension requests felt unclear and especially stressful when students
                  were already overwhelmed.
                </li>

                <li>
                  Critique anxiety reduced participation, particularly for shy students.
                </li>

                <li>
                  Different tutors often gave conflicting advice with no easy way to
                  compare it.
                </li>

                <li>
                  Deadlines were spread across notebooks, email and institutional
                  platforms.
                </li>
              </ul>
            </div>

            <img
              className="boardImage"
              loading="lazy"
              src="/portfolio/hci/board-1.jpg"
              alt="Research board showing the ArtEase problem, methods, findings and Maya persona"
            />
          </section>

          <section className="personaSection" data-reveal><div><p>PRIMARY PERSONA</p><h2>Meet Maya</h2><p>Maya is a 21-year-old third-year Fine Art student balancing long studio days with dissertation work. Depression affects her motivation and organisation, while inconsistent tutor feedback makes it difficult to decide what to prioritise.</p><blockquote>"Every tutor says something different-I never know which advice to follow."</blockquote></div><div className="needsCard"><span>NEEDS</span><ul><li>A low-stress extension process</li><li>One place to organise tutor feedback</li><li>Reassurance before sharing artwork</li><li>Clear deadlines and progress</li></ul></div></section>

          <section id="hci-definition" className="journeySection" data-reveal><div className="caseSectionTitle"><p>02  /  DEFINING THE EXPERIENCE</p><h2>Three journeys shaped the prototype</h2></div><div className="taskGrid"><div><span>01</span><h3>Request an extension</h3><p>Select modules and a reason, add supporting notes, review the information and submit-or safely save a draft.</p></div><div><span>02</span><h3>Share critique artwork</h3><p>Upload work with a title and description, understand its visibility and read constructive peer feedback.</p></div><div><span>03</span><h3>Compare tutor feedback</h3><p>Review advice from multiple tutors and identify areas of agreement or contradiction without visual overload.</p></div></div><img className="boardImage" loading="lazy" src="/portfolio/hci/board-2.jpg" alt="Storyboard showing a day in Maya's life and how ArtEase supports her" /></section>

          <section id="hci-flows" className="hciFlows" data-reveal><div className="caseSectionTitle"><p>03 / KEY USER FLOWS</p><h2>Three complete journeys, designed around moments of uncertainty</h2></div><div className="hciFlowList"><figure><div className="flowHeader"><span>FLOW 01</span><div><h3>Request an academic extension</h3><p>A four-step process moves from module selection to reason, supporting evidence and review. Progress indicators, reversible navigation, save-draft controls and a final summary reduce the risk of submitting incorrect information.</p></div></div><a href="/portfolio/hci/extension-flow.png" target="_blank" rel="noreferrer" aria-label="Open the extension request flow at full size"><img loading="lazy" src="/portfolio/hci/extension-flow.png" alt="Five-screen extension request flow covering module selection, reason, evidence and review" /></a><figcaption>Modules &rarr; Reason &rarr; Notes &rarr; Review <em>Open full size &nearr;</em></figcaption><div className="hciFlowVideo"><div className="phoneVideoFrame"><video controls autoPlay muted loop playsInline preload="metadata" aria-label="Request an academic extension interactive prototype walkthrough"><source src="/portfolio/hci/extension-request-prototype.mp4" type="video/mp4" />Your browser does not support embedded video.</video></div><div><span>INTERACTIVE PROTOTYPE</span><p>The walkthrough shows the complete request journey in motion, from starting a request through the guided steps and review.</p></div></div></figure><figure><div className="flowHeader"><span>FLOW 02</span><div><h3>Collect and compare tutor feedback</h3><p>Students move from a project overview to individual tutors and then a consolidated comparison. Agreements, mixed opinions and contradictions are separated so feedback becomes actionable rather than overwhelming.</p></div></div><a href="/portfolio/hci/feedback-flow.png" target="_blank" rel="noreferrer" aria-label="Open the feedback comparison flow at full size"><img loading="lazy" src="/portfolio/hci/feedback-flow.png" alt="Three-screen feedback flow showing projects, tutors and comparison insights" /></a><figcaption>Projects &rarr; Tutors &rarr; Comparison <em>Open full size &nearr;</em></figcaption></figure><figure><div className="flowHeader"><span>FLOW 03</span><div><h3>Share work and receive critique</h3><p>The critique journey connects discovery, a structured upload form and the final artwork discussion. Optional anonymity and clear visibility cues help make sharing feel safer.</p></div></div><a href="/portfolio/hci/critique-flow.png" target="_blank" rel="noreferrer" aria-label="Open the artwork critique flow at full size"><img loading="lazy" src="/portfolio/hci/critique-flow.png" alt="Three-screen critique flow showing the hub, artwork upload and comments" /></a><figcaption>Discover &rarr; Upload &rarr; Discuss <em>Open full size &nearr;</em></figcaption></figure></div></section>

          <section id="hci-iteration" className="iterationSection" data-reveal><div className="caseSectionTitle"><p>04  /  ITERATION</p><h2>Testing early made uncertainty visible</h2></div><div className="iterationGrid"><div><span>VERSION 1</span><h3>Make every action reversible</h3><p>Users did not understand the progress circles, could not save a request and lacked a clear exit. I added labelled steps, Save Draft, a visible Exit action and a shorter review summary.</p></div><div><span>VERSION 2</span><h3>Explain consequences before commitment</h3><p>Users wanted to know who could see critique posts and whether multiple reasons or images were allowed. I added visibility labels, focused microcopy, filters and clearer upload guidance.</p></div></div><div className="boardPair"><img loading="lazy" src="/portfolio/hci/board-3.jpg" alt="First paper prototype and usability findings" /><img src="/portfolio/hci/board-4.jpg" alt="Second paper prototype and refinements following testing" /></div></section>

          <section id="hci-testing" className="testingSection" data-reveal><div className="caseSectionTitle"><p>05  /  SOFTWARE PROTOTYPE & TESTING</p><h2>Clarity improved confidence</h2></div><p className="testingLead">Four new participants completed the same three tasks in an interactive mid-fidelity Figma prototype. Testing focused on completion, hesitation, errors and verbal feedback. Informed consent was collected and no personal data was recorded.</p><div className="findingGrid"><div><strong>3/4</strong><h3>Needed clearer selection rules</h3><p>Step labels, categorised modules and microcopy reduced hesitation during extension requests.</p></div><div><strong>2/4</strong><h3>Paused before sharing work</h3><p>Visibility and anonymity cues increased confidence by explaining exactly who would see a post.</p></div><div><strong>3/4</strong><h3>Struggled with comparison indicators</h3><p>Simpler labels, spacing and colour coding made multi-tutor feedback easier to interpret.</p></div></div><img className="boardImage" loading="lazy" src="/portfolio/hci/board-5.jpg" alt="Annotated ArtEase software prototype and usability observation table" /></section>

          <section id="hci-outcome" className="reflectionSection" data-reveal><div><p>06  /  REFLECTION</p><h2>The most important usability issue was emotional, not technical.</h2></div><div><p>Participants could generally understand the features. Their hesitation came from uncertainty about outcomes: whether progress could be saved, who could see their artwork and what feedback indicators meant. Small changes to labels, hierarchy and reassurance cues had a meaningful effect on confidence.</p><p>The project reinforced that accessibility includes emotional usability. A process can be technically simple and still feel difficult when users are already under pressure.</p><h3>What I would do next</h3><ul><li>Test with a larger range of Art & Design courses.</li><li>Run longitudinal testing during peak critique periods.</li><li>Include tutor perspectives and develop tutor-facing tools.</li><li>Further simplify comparison visualisations.</li></ul></div><img className="boardImage" loading="lazy" src="/portfolio/hci/board-6.jpg" alt="User testing themes, discussion, reflection and future improvements" /></section>

          <section className="caseNext" data-reveal><p>END OF CASE STUDY</p><h2>Explore another project</h2><a href="/work" onClick={(event) => navigate(event, "/work")}>BACK TO ALL UX WORK &rarr;</a></section>
        </article>}
        {pathname === "/contact" && <section className="contactIntro" data-reveal><p>LET&apos;S CONNECT</p><h1>Have a project, idea or opportunity?</h1><a href="mailto:kubbybriggs@gmail.com">kubbybriggs@gmail.com</a></section>}
      </main>

      <footer id="contact" data-reveal>
        <h2>
          You made it to the
          <br />
          bottom! While you&apos;re
          <br />
          here, let&apos;s connect.
        </h2>

        <div className="contact">
          <span>EMAIL</span>
          <a href="mailto:kubbybriggs@gmail.com">
            kubbybriggs@gmail.com
          </a>

          <span>LINKEDIN</span>
          <a
            href="https://www.linkedin.com/in/kubbybriggs"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/kubbybriggs
          </a>
        </div>
      </footer>
      <a
        className={`backToTop ${showTop ? "backToTopVisible" : ""}`}
        href="#top"
        aria-label="Back to top"
        style={{ background: `conic-gradient(#4c4b4f ${scrollProgress}%, rgba(76,75,79,.18) ${scrollProgress}%)` }}
      ><span>&uarr;</span></a>
    </div>
  );
}

export default App;
