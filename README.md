# 🌌 Sufi Hassan Asim - AI Portfolio Website

> **"A living digital universe where innovation meets artistry — built for the mind of an AI engineer, powered by Firebase, experienced across every device."**

A visually breathtaking, fully responsive, gamified personal portfolio website for Sufi Hassan Asim, an AI Engineer and Machine Learning Specialist. This isn't just a portfolio—it's an immersive interactive experience that showcases AI expertise through cutting-edge web technologies.

## ✨ Features

### 🎮 Gamification Engine
- **Progress Tracking**: Dynamic progress bar showing exploration completion
- **Achievement System**: Unlock badges for various milestones
- **Easter Eggs**: Hidden interactions and secret pages
- **Time-based Rewards**: Special achievements for engagement duration

### 🎨 Visual Design
- **Animated Borders**: Flowing gradient animations on all cards
- **Wave Backgrounds**: Video backgrounds for desktop, SVG for mobile
- **Theme System**: Dark/Light mode with persistent state
- **Responsive Design**: Flawless across all devices (mobile, tablet, desktop)

### 🔧 Technical Features
- **Firebase Backend**: Firestore, Storage, Authentication, Hosting
- **Gmail Integration**: Contact form sends emails directly to your inbox
- **Admin Dashboard**: Password-protected content management
- **Performance Optimized**: Lazy loading, code splitting, <150KB initial bundle

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project setup
- Gmail API credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Hassan-asim/sufi-portfolio.git
   cd sufi-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Firebase Configuration
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

   # Gmail Service Configuration
   VITE_GMAIL_CLIENT_ID=your_gmail_client_id
   VITE_GMAIL_CLIENT_SECRET=your_gmail_client_secret
   VITE_OAUTH_REFRESH_TOKEN=your_refresh_token
   VITE_SENDER_EMAIL=your_email@gmail.com
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Firebase Setup**
   - Create a Firebase project
   - Enable Firestore, Storage, Authentication, and Hosting
   - Set up Firestore security rules (see below)
   - Create the required collections

5. **Run the development server**
   ```bash
   npm run dev
   ```

## 🗄️ Firebase Setup

### Firestore Collections

#### 1. `users` (Admin Only)
```json
{
  "uid": "admin-sufi-001",
  "email": "hassanasim337@gmail.com",
  "name": "Sufi Hassan Asim",
  "role": "admin",
  "lastLogin": "2025-04-05T10:00:00Z",
  "createdAt": "2025-03-01T00:00:00Z"
}
```

#### 2. `settings` (Global Site Config)
```json
{
  "theme": "dark",
  "showGamification": true,
  "heroAnimation": "wave",
  "sidebarCollapsed": false,
  "lazyLoadProjects": true,
  "enableAccelerometer": false,
  "mobileBackground": "svg-wave",
  "contactEmail": "hassanasim337@gmail.com",
  "phone": "+92 330 5241433",
  "linkedin": "https://linkedin.com/in/sufi-hassan-asim",
  "github": "https://github.com/Hassan-asim",
  "summary": "An innovative and results-driven AI Engineer...",
  "hobbies": ["Robotics", "Reinforcement Learning", "Generative AI Models"],
  "languages": ["Urdu", "English", "German", "French", "Punjabi"],
  "certifications": ["OpenCV Bootcamp", "Graphic Design", "Freelancing"],
  "education": {
    "degree": "Bachelor of Science in Artificial Intelligence (BS-AI)",
    "university": "COMSATS University Islamabad",
    "graduationYear": "2025",
    "fyp": "PIXIE – AI Assistant Robot"
  },
  "version": "1.2.0"
}
```

#### 3. `projects` (Core Content)
```json
{
  "id": "pixie-ai-robot",
  "title": "PIXIE – The AI-Powered Assistant Robot",
  "subtitle": "1st Place Winner, COMSATS Career Expo 2025",
  "description": "A voice-controlled robotic system...",
  "techStack": ["TensorFlow", "OpenCV", "PyTorch", "YOLO"],
  "imageUrl": "https://firebasestorage.googleapis.com/...",
  "imageUrlMobile": "https://firebasestorage.googleapis.com/...",
  "githubLink": "https://github.com/Hassan-asim",
  "deploymentLink": "https://pixie-ai-robot.vercel.app",
  "category": "Robotics",
  "isFeatured": true,
  "order": 1,
  "tags": ["AI", "Robotics", "Computer Vision", "Winner"],
  "createdAt": "2025-03-15T12:00:00Z",
  "updatedAt": "2025-04-05T08:30:00Z"
}
```

#### 4. `userActivity` (Gamification Data)
```json
{
  "userId": "visitor_abc123",
  "deviceType": "mobile",
  "platform": "iOS",
  "browser": "Chrome",
  "visitedProjects": ["pixie-ai-robot", "virtual-dentist-analyzer"],
  "timeSpentSeconds": 1245,
  "achievementsUnlocked": ["Explorer", "AI Enthusiast", "Wave Rider"],
  "lastSeen": "2025-04-05T10:15:00Z"
}
```

#### 5. `messages` (Contact Form)
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello, I'm interested in...",
  "createdAt": "2025-04-05T10:00:00Z",
  "read": false
}
```

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - admin only
    match /users/{userId} {
      allow read, write: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
    }
    
    // Settings - read for all, write for admin
    match /settings/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
    }
    
    // Projects - read for all, write for admin
    match /projects/{projectId} {
      allow read: if true;
      allow write: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
    }
    
    // User activity - read for admin, write for all
    match /userActivity/{userId} {
      allow read: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
      allow write: if true;
    }
    
    // Messages - read for admin, write for all
    match /messages/{messageId} {
      allow read: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
      allow write: if true;
    }
  }
}
```

### Storage Security Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Public read for all assets
    match /{projectId} {
      allow read: if true;
      allow write: if request.auth != null && 
        request.auth.token.email == "hassanasim337@gmail.com";
    }
  }
}
```

## 📁 Project Structure

```
src/
├── components/
│   ├── AnimatedBorder.jsx      # Animated gradient borders
│   ├── PrivateRoute.jsx        # Protected admin routes
│   ├── ProgressBar.jsx         # Gamification progress
│   ├── Sidebar.jsx             # Responsive navigation
│   └── ThemeToggle.jsx         # Theme switcher
├── contexts/
│   ├── AuthContext.jsx         # Firebase authentication
│   ├── GamificationContext.jsx # User activity tracking
│   └── ThemeContext.jsx        # Theme management
├── firebase/
│   └── firebaseConfig.js       # Firebase configuration
├── pages/
│   ├── About.jsx               # About page with skills
│   ├── Admin.jsx               # Admin dashboard
│   ├── Contact.jsx             # Contact form with Gmail
│   ├── Home.jsx                # Hero section
│   ├── Lab.jsx                 # Secret lab page
│   ├── Login.jsx               # Admin login
│   ├── ProjectDetail.jsx       # Individual project view
│   ├── Projects.jsx            # Project gallery
│   └── Resume.jsx              # Resume page
├── services/
│   └── gmailService.js         # Gmail API integration
├── App.jsx                     # Main app component
├── index.css                   # Global styles
└── main.jsx                    # App entry point
```

## 🎮 Gamification Features

### Achievement System
- **Explorer**: Visit 3+ projects
- **AI Enthusiast**: View 5+ tech stacks
- **Wave Rider**: Watch 3+ gradient animations
- **Mobile Master**: Spend >90s on mobile
- **Lab Discoverer**: Unlock secret page
- **Dedicated Mind**: Stay >5 minutes

### Easter Eggs
- **Lab Unlock**: Click Sufi's name 3 times within 2 seconds
- **Secret Mode**: Click theme toggle 7 times
- **Accelerometer**: Tilt device for wave parallax (mobile)

## 🎨 Theme System

### Dark Mode (Default)
- Background: `#0f172a` (Deep Space Navy)
- Secondary: `#1e293b` (Midnight Gray)
- Text: `#e2e8f0` (Soft White)
- Accent: `#60a5fa → #818cf8 → #a78bfa`

### Light Mode
- Background: `#f8fafc` (Off-White)
- Secondary: `#e2e8f0` (Light Gray)
- Text: `#1e293b` (Dark Charcoal)
- Accent: `#3b82f6 → #6366f1 → #8b5cf6`

## 📱 Responsive Design

### Breakpoints
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

### Mobile Optimizations
- Full-screen overlay navigation
- Reduced animation complexity
- SVG wave backgrounds
- Touch-friendly interactions (48px+ targets)

## 🚀 Deployment

### Firebase Hosting
```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

### Environment Variables
Ensure all environment variables are set in your deployment platform:
- Firebase configuration
- Gmail API credentials
- Any additional API keys

## 🔧 Admin Dashboard

### Access
- URL: `/admin`
- Email: `hassanasim337@gmail.com`
- Password: `account0.`

### Features
- Project management (CRUD)
- Settings configuration
- Message viewing
- Analytics dashboard
- Image upload with auto-optimization

## 📊 Performance

### Targets
- Lighthouse Score: >95 on all categories
- Initial Bundle: <150KB
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s

### Optimizations
- Code splitting by routes
- Lazy loading for images
- Service worker caching
- Image optimization (WebP)
- Tree shaking

## 🛠️ Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Code Style
- ESLint configuration included
- Prettier formatting
- React best practices
- Component-based architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Sufi Hassan Asim**
- Email: hassanasim337@gmail.com
- LinkedIn: [sufi-hassan-asim](https://linkedin.com/in/sufi-hassan-asim)
- GitHub: [Hassan-asim](https://github.com/Hassan-asim)
- Phone: +92 330 5241433

## 🙏 Acknowledgments

- Firebase for backend services
- Framer Motion for animations
- React Icons for iconography
- Tailwind CSS for styling
- COMSATS University Islamabad for education

---

**Built with ❤️ by Sufi Hassan Asim**

*"This isn't a portfolio. It's a digital manifesto."*