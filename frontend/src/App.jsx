import { Routes, Route, Link } from "react-router-dom";
import Careers from "./pages/Careers";
import Chatbot from "./components/Chatbot";
import "./App.css";

const services = [
  {
    title: "IT Staffing",
    text: "Flexible staffing support for contract, contract-to-hire, and full-time technology roles.",
    icon: "01",
  },
  {
    title: "Software Development",
    text: "Modern web, mobile, and enterprise applications built for scalability and performance.",
    icon: "02",
  },
  {
    title: "Cloud & Data",
    text: "Cloud platforms, data pipelines, analytics, automation, and enterprise data support.",
    icon: "03",
  },
  {
    title: "Professional Training",
    text: "Technology training in cloud, data engineering, Salesforce, QA, DevOps, and full stack.",
    icon: "04",
  },
];

const stats = [
  ["38+", "Happy Clients"],
  ["126+", "Professionals"],
  ["14+", "Projects Completed"],
  ["6+", "Teams"],
];

const clients = [
  "Wipro",
  "Cognizant",
  "TCS",
  "Collabera",
  "KFORCE",
  "HAYS",
  "System Soft",
  "Nutech",
];

function Header() {
  return (
    <header className="smartHeader">
      <Link to="/" className="brandMark">
        <img src="/warrior-logo.png" alt="Warrior Tech Solutions" />
        <div>
          <h2>WARRIOR</h2>
          <p>TECH SOLUTIONS</p>
        </div>
      </Link>

      <nav className="navDock">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/careers">Careers</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Link to="/contact" className="headerAction">
        Start Project
      </Link>
    </header>
  );
}

function Footer() {
  return (
    <footer className="futureFooter">
      <div className="footerMain">
        <div>
          <div className="footerLogo">
            <img src="/warrior-logo.png" alt="Warrior Tech Solutions" />
            <div>
              <h3>WARRIOR</h3>
              <p>TECH SOLUTIONS</p>
            </div>
          </div>

          <p className="footerIntro">
            Talent • Tech • Trust. Warrior Tech Solutions helps businesses grow
            through staffing, consulting, software development, training,
            outsourcing, cloud, and data solutions.
          </p>
        </div>

        <div className="footerLinks">
          <h4>Explore</h4>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footerContact">
          <h4>Contact</h4>
          <p>info@warriortechsolutions.com</p>
          <p>+1 813-731-0144</p>
          <p>10347 Cross Creek Blvd, Tampa, FL</p>
          <p>Kovilampakkam, Chennai, India</p>
        </div>

        <div className="footerNewsletter">
          <h4>Let’s Connect</h4>
          <p>Have a staffing, software, cloud, or training requirement?</p>
          <Link to="/contact">Contact Warrior Tech →</Link>
        </div>
      </div>

      <div className="footerBottom">
        <span>© 2026 Warrior Tech Solutions</span>
        <span>Built around Talent • Tech • Trust</span>
      </div>
    </footer>
  );
}

function PageHero({ label, title, text }) {
  return (
    <section className="innerHero">
      <span>{label}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="nextHero">
        <div className="heroNoise"></div>

        <div className="heroLeft">
          <span className="heroBadge">AI-Ready Technology Partner</span>

          <h1>
            Future-ready talent and technology for modern business growth.
          </h1>

          <p>
            Warrior Tech Solutions helps companies build smarter teams, modern
            digital products, cloud platforms, data systems, and professional
            training programs.
          </p>

          <div className="heroActions">
            <Link to="/services" className="primaryBtn">
              Explore Services
            </Link>
            <Link to="/careers" className="secondaryBtn">
              View Careers
            </Link>
          </div>
        </div>

        <div className="heroRight">
          <div className="aiOrb">
            <span></span>
            <strong>WTS</strong>
          </div>

          <div className="floatingCard cardOne">
            <h3>Talent</h3>
            <p>Skilled technology professionals</p>
          </div>

          <div className="floatingCard cardTwo">
            <h3>Tech</h3>
            <p>Cloud, data, software, and automation</p>
          </div>

          <div className="floatingCard cardThree">
            <h3>Trust</h3>
            <p>Reliable delivery and long-term support</p>
          </div>
        </div>
      </section>

      <section className="statPanel">
        {stats.map(([number, label]) => (
          <div key={label}>
            <h2>{number}</h2>
            <p>{label}</p>
          </div>
        ))}
      </section>

      <section className="sectionWrap">
        <div className="sectionTitle center">
          <span>What We Do</span>
          <h2>Smart services designed for modern companies</h2>
          <p>
            We combine workforce support, technology consulting, development,
            training, and delivery to help businesses move faster.
          </p>
        </div>

        <div className="bentoServices">
          {services.map((service) => (
            <article className="bentoCard" key={service.title}>
              <div className="bentoNumber">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to="/services">Learn more →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="splitFeature">
        <div>
          <span>Why Warrior Tech</span>
          <h2>Modern delivery with a human-first approach.</h2>
          <p>
            We understand business requirements, connect the right people,
            deliver scalable technology, and support clients through every stage
            of growth.
          </p>
        </div>

        <div className="featureStack">
          <div>
            <h3>01</h3>
            <p>Flexible staffing and consulting models</p>
          </div>
          <div>
            <h3>02</h3>
            <p>Cloud, data, software, training, and support expertise</p>
          </div>
          <div>
            <h3>03</h3>
            <p>Long-term partnerships built on transparency and trust</p>
          </div>
        </div>
      </section>

      <section className="clientArea">
        <div className="sectionTitle center">
          <span>Our Clients</span>
          <h2>Trusted by technology-driven teams</h2>
        </div>

        <div className="clientRail">
          <div className="clientTrack">
            {[...clients, ...clients].map((client, index) => (
              <div className="clientTile" key={`${client}-${index}`}>
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="finalCTA">
        <span>Ready to start?</span>
        <h2>Let’s build your next team, product, or technology solution.</h2>
        <Link to="/contact">Start a Conversation</Link>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageHero
        label="About Us"
        title="A trusted technology and talent partner"
        text="Warrior Tech Solutions supports organizations through IT staffing, consulting, software development, training, outsourcing, application management, and infrastructure support."
      />

      <section className="sectionWrap">
        <div className="aboutGrid">
          <div>
            <span>Who We Are</span>
            <h2>We help businesses grow with the right people and technology.</h2>
            <p>
              Since 2008, Warrior Tech Solutions has helped clients with IT
              services, staffing, professional training, outsourcing, software
              development, remote infrastructure management, and application
              support.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200"
            alt="Team collaboration"
          />
        </div>
      </section>

      <section className="valueGrid">
        <div>
          <h3>Mission</h3>
          <p>Deliver reliable technology solutions that create measurable value.</p>
        </div>
        <div>
          <h3>Vision</h3>
          <p>Become a trusted partner for technology talent and innovation.</p>
        </div>
        <div>
          <h3>Values</h3>
          <p>Transparency, professionalism, customer focus, and trust.</p>
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <>
      <PageHero
        label="Services"
        title="Modern services for growing businesses"
        text="Explore staffing, software development, cloud, data, training, outsourcing, and managed technology support."
      />

      <section className="sectionWrap">
        <div className="bentoServices">
          {services.map((service) => (
            <article className="bentoCard" key={service.title}>
              <div className="bentoNumber">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Blog() {
  const posts = [
    "Integrating AI into Salesforce Marketing Cloud",
    "Preparing for Salesforce Marketing Cloud Certification",
    "Data Ingestion and Identity Resolution in Salesforce Data Cloud",
    "The Impact of Remote Work on Hiring Trends",
  ];

  return (
    <>
      <PageHero
        label="Blog"
        title="Technology insights and digital trends"
        text="Read articles about staffing, Salesforce, cloud, AI, digital transformation, training, and recruitment."
      />

      <section className="blogPage">
        <div className="blogMain">
          {posts.map((post) => (
            <article className="blogCard" key={post}>
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200"
                alt={post}
              />
              <div>
                <span>Technology</span>
                <h2>{post}</h2>
                <p>
                  Explore insights, trends, and practical updates from Warrior
                  Tech Solutions.
                </p>
                <small>June 18, 2025</small>
              </div>
            </article>
          ))}
        </div>

        <aside className="blogSidebar">
          <div>
            <h3>Search</h3>
            <input placeholder="Search articles..." />
          </div>
          <div>
            <h3>Categories</h3>
            <button>Technology</button>
            <button>IT Staffing</button>
            <button>Salesforce</button>
            <button>Training</button>
          </div>
        </aside>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageHero
        label="Contact Us"
        title="Let’s talk about your next technology goal"
        text="Reach out for staffing, consulting, training, outsourcing, cloud, data, or software development requirements."
      />

      <section className="contactPage">
        <div>
          <h2>Contact Information</h2>
          <p>10347 Cross Creek Blvd, Suite C-5, Tampa, Florida 33647, USA</p>
          <p>Kovilampakkam, Chennai, Tamilnadu 600117, India</p>
          <p>info@warriortechsolutions.com</p>
          <p>+1 813-731-0144</p>
        </div>

        <form>
          <input placeholder="Your Name" required />
          <input placeholder="Email Address" required />
          <select>
            <option>Select Service</option>
            <option>IT Staffing</option>
            <option>Software Development</option>
            <option>Cloud & Data</option>
            <option>Training</option>
          </select>
          <textarea placeholder="Tell us about your requirement" />
          <button>Submit Request</button>
        </form>
      </section>
    </>
  );
}

function App() {
  return (
    <div className="site">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;