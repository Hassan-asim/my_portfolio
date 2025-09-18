import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

// Resume download utility
export const downloadResume = async () => {
  try {
    // Try to get PDF resume from Firestore
    const resumeDoc = await getDoc(doc(db, 'settings', 'resume'));
    
    if (resumeDoc.exists() && resumeDoc.data().pdfUrl) {
      // Download PDF resume
      const pdfUrl = resumeDoc.data().pdfUrl;
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = 'Sufi_Hassan_Asim_Resume.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
  } catch (error) {
    console.warn('Could not fetch PDF resume, falling back to text version:', error);
  }

  // Fallback to text resume if PDF is not available
  const resumeContent = `
SUFI HASSAN ASIM
AI Engineer & Machine Learning Specialist
Email: hassanasim337@gmail.com
Phone: +92-330-5241433
Location: Islamabad, Pakistan

PROFESSIONAL SUMMARY
Innovative AI Engineer and Machine Learning Specialist with expertise in developing, deploying, and optimizing AI-powered solutions. Winner of COMSATS Career Expo 2025 with PIXIE – The AI-Powered Assistant Robot. Passionate about creating intelligent solutions that make a difference.

EDUCATION
COMSATS University Islamabad
Bachelor's Degree in Computer Science
Expected Graduation: 2025

ACHIEVEMENTS
• 1st Place Winner, COMSATS Career Expo 2025
• Developed PIXIE – The AI-Powered Assistant Robot
• Multiple AI/ML project implementations

TECHNICAL SKILLS
• Programming Languages: Python, JavaScript, Java, C++
• AI/ML Frameworks: TensorFlow, PyTorch, OpenCV, Scikit-learn
• Web Technologies: React, Node.js, Firebase, HTML/CSS
• Database: MongoDB, SQL, Firestore
• Tools: Git, Docker, AWS, Google Cloud Platform
• Specializations: Computer Vision, NLP, Deep Learning, Robotics

PROJECTS
1. PIXIE - AI-Powered Assistant Robot
   - Winner of COMSATS Career Expo 2025
   - Advanced AI integration with robotics
   - Real-time voice processing and response

2. Machine Learning Models
   - Computer Vision applications
   - Natural Language Processing systems
   - Predictive analytics solutions

3. Web Applications
   - Full-stack development with React
   - Firebase integration
   - Responsive design implementation

EXPERIENCE
Freelance AI Engineer
• Developing AI-powered solutions for various clients
• Implementing machine learning models
• Creating web applications with modern technologies

CERTIFICATIONS
• AI and Machine Learning Specialization
• Deep Learning Certification
• Web Development Bootcamp

LANGUAGES
• English (Fluent)
• Urdu (Native)

REFERENCES
Available upon request
  `;

  // Create a blob with the resume content
  const blob = new Blob([resumeContent], { type: 'text/plain' });
  
  // Create a download link
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sufi_Hassan_Asim_Resume.txt';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  
  // Cleanup
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Alternative: Download from a URL (if you have a PDF resume hosted)
export const downloadResumeFromURL = (url) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sufi_Hassan_Asim_Resume.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
