
import React from 'react';

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-bold text-blue-400 border-b-2 border-blue-400 pb-2 mb-4">{title}</h2>
    {children}
  </section>
);

const Pill = ({ text }) => (
  <span className="inline-block bg-gray-700 text-blue-200 rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2">{text}</span>
);

const ResumePage = () => {
  const skills = {
    "Artificial Intelligence & Machine Learning": ["Supervised/Unsupervised Learning", "Deep Learning (CNNs, RNNs, GANs)", "Agentic AI", "LLMs", "Prompt Engineering", "OpenCV", "YOLOv5", "Facial/Gesture Recognition", "NLP", "Transformers", "BERT", "Rasa", "LangChain", "LlamaIndex", "TensorFlow", "PyTorch", "Keras", "Scikit-learn"],
    "Data Science & Analysis": ["Data Preprocessing", "Feature Engineering", "EDA", "Matplotlib", "Seaborn", "Plotly", "NumPy", "Pandas"],
    "Programming & Software Development": ["Python", "JavaScript", "Java", "C++", "SQL", "Django", "FastAPI", "Node.js", "HTML5", "CSS3", "Tailwind CSS", "React", "Flutter", "Firebase", "MongoDB", "MySQL"],
    "Tools & DevOps": ["Git", "GitHub", "Postman", "Jupyter Notebook", "VS Code", "CI/CD", "GitHub Actions", "Docker", "AWS EC2", "Firebase Hosting", "Render"],
    "UI/UX & Design": ["Figma", "Adobe Illustrator", "Photoshop", "Canva", "Wireframing", "Prototyping"],
  };

  return (
    <div className="p-4 sm:p-8 bg-space-navy text-soft-white font-sans">
      <div className="max-w-6xl mx-auto">
        
        <header className="text-center py-6 border-b border-gray-700">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">SUFI HASSAN ASIM</h1>
          <p className="mt-4 text-base sm:text-lg text-blue-300 max-w-4xl mx-auto">
            AI Engineer | Agentic AI | Data Analyst | NLP | Computer Vision | Artificial Intelligence Expert | App Developer | Software Engineer | Machine Learning Expert | ML Engineer | Full Stack Development
          </p>
        </header>

        <section className="text-center my-6">
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-gray-300">
            <a href="tel:+923305241433" className="hover:text-blue-400 transition-colors">Phone: +92 330 5241433</a>
            <span className="hidden md:inline">|</span>
            <a href="mailto:hassanasim337@gmail.com" className="hover:text-blue-400 transition-colors">Email: hassanasim337@gmail.com</a>
            <span className="hidden md:inline">|</span>
            <a href="https://www.linkedin.com/in/sufi-hassan-asim" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors font-semibold">LinkedIn</a>
            <span className="hidden md:inline">|</span>
            <a href="https://github.com/Hassan-asim" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors font-semibold">GitHub</a>
          </div>
        </section>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="lg:col-span-2">
            <Section title="SUMMARY">
              <p className="text-gray-300 leading-relaxed">
                AI Engineer and Software Developer with a strong academic foundation and proven hands-on industry experience. Recently graduated with a BS in Artificial Intelligence from COMSATS University Islamabad, I specialize in building intelligent, autonomous systems that bridge theory with real-world impact. Winner of Overall 1st Position at COMSATS Career Expo 2025 for PIXIE – The AI-Powered Assistant Robot, earning a prestigious cash prize across all categories. Proven expertise in Agentic AI, LLMs, LangChain, LlamaIndex, NLP, Computer Vision, Generative AI, and Full-Stack Development. Designed and deployed over 13 AI-powered applications—from robotics and healthcare tools to browser extensions and mobile SOS apps—demonstrating end-to-end ownership from concept to deployment.
              </p>
            </Section>

            <Section title="EXPERIENCE">
              <div className="space-y-6">
                <div className="transform transition-transform duration-300 hover:scale-105 p-4 rounded-lg bg-gray-800/50">
                  <h3 className="text-xl font-bold text-white">AI Intern</h3>
                  <p className="font-semibold text-blue-300">Launchify LLC | April 2024 – June 2024</p>
                  <p className="mt-2 text-gray-300">Designed AI-based recommendation engines and predictive modeling pipelines using TensorFlow and Scikit-learn. Deployed models on AWS EC2 with Docker containers; optimized inference latency by 32% via quantization.</p>
                </div>
                {/* Add other experiences similarly */}
              </div>
            </Section>

            <Section title="KEY PROJECTS">
              <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-gray-800/50">
                    <h3 className="text-xl font-bold text-white">PIXIE – The AI-Powered Assistant Robot</h3>
                    <p className="mt-1 text-gray-400">Voice-controlled robotic system with facial recognition, environment-aware navigation, and agentic decision-making. Winner – COMSATS Career Expo 2025 (1st Place Overall).</p>
                    <div className="mt-2"><Pill text="TensorFlow" /><Pill text="OpenCV" /><Pill text="LangChain" /><Pill text="LlamaIndex" /></div>
                  </div>
                   <div className="p-4 rounded-lg bg-gray-800/50">
                    <h3 className="text-xl font-bold text-white">AI-Powered Resume Screener</h3>
                    <p className="mt-1 text-gray-400">Automated CV parser and candidate ranking system deployed on Render.</p>
                    <div className="mt-2"><Pill text="BERT" /><Pill text="Flask" /><Pill text="React" /></div>
                  </div>
              </div>
            </Section>
          </div>
          
          <div className="lg:col-span-1">
            <Section title="TECHNICAL SKILLS">
              {Object.entries(skills).map(([category, list]) => (
                <div key={category} className="mb-4">
                  <h3 className="font-bold text-lg text-white mb-2">{category}</h3>
                  <div className="flex flex-wrap">
                    {list.map(skill => <Pill key={skill} text={skill} />)}
                  </div>
                </div>
              ))}
            </Section>

            <Section title="EDUCATION">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-white">Bachelor of Science in Artificial Intelligence</h3>
                <p className="font-semibold text-blue-300">COMSATS University Islamabad | 2021 – 2025</p>
                <p className="mt-2 text-gray-300">GPA: 3.7/4.0 (estimated)</p>
                <p className="mt-1 text-gray-300">FYP: PIXIE – AI Assistant Robot (1st Place Overall, Cash Prize)</p>
              </div>
            </Section>
            
            <Section title="LANGUAGES">
                <Pill text="Urdu (Native)" />
                <Pill text="English (Professional Fluency)" />
                <Pill text="German (Intermediate)" />
                <Pill text="French (Basic)" />
                <Pill text="Punjabi (Native)" />
            </Section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ResumePage;
