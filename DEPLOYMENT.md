# 🚀 Deployment Guide

This guide will help you deploy the Sufi Hassan Asim Portfolio website to Firebase Hosting.

## Prerequisites

1. **Firebase CLI installed**
   ```bash
   npm install -g firebase-tools
   ```

2. **Firebase project created**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Firestore, Storage, Authentication, and Hosting

3. **Gmail API setup**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Enable Gmail API
   - Create OAuth 2.0 credentials
   - Generate refresh token

## Step 1: Firebase Setup

### 1.1 Initialize Firebase
```bash
firebase login
firebase init
```

Select the following services:
- ✅ Firestore
- ✅ Storage
- ✅ Authentication
- ✅ Hosting

### 1.2 Configure Firestore
```bash
# Use existing project
# Select your project
# Use default rules (we'll update them)
# Enable public access (we'll secure it later)
```

### 1.3 Configure Storage
```bash
# Use existing project
# Select your project
# Use default rules (we'll update them)
# Enable public access (we'll secure it later)
```

### 1.4 Configure Hosting
```bash
# Use existing project
# Select your project
# Public directory: dist
# Single-page app: Yes
# Overwrite index.html: No
```

## Step 2: Environment Variables

### 2.1 Create .env file
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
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
VITE_SENDER_EMAIL=hassanasim337@gmail.com
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### 2.2 Get Firebase Config
1. Go to Project Settings → General
2. Scroll down to "Your apps"
3. Click "Add app" → Web
4. Copy the config values

## Step 3: Firestore Setup

### 3.1 Create Collections
Run these commands in Firebase Console → Firestore Database:

#### Create `users` collection
```javascript
// Document ID: admin-sufi-001
{
  "uid": "admin-sufi-001",
  "email": "hassanasim337@gmail.com",
  "name": "Sufi Hassan Asim",
  "role": "admin",
  "lastLogin": "2025-04-05T10:00:00Z",
  "createdAt": "2025-03-01T00:00:00Z"
}
```

#### Create `settings` collection
```javascript
// Document ID: global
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
  "summary": "An innovative and results-driven AI Engineer and Machine Learning Specialist with hands-on expertise in developing, deploying, and optimizing AI-powered solutions. Passionate about creating intelligent systems that solve real-world problems.",
  "hobbies": [
    "Robotics",
    "Reinforcement Learning",
    "Generative AI Models",
    "Chess",
    "Cooking",
    "AI Community Volunteering",
    "Traveling"
  ],
  "languages": ["Urdu", "English", "German", "French", "Punjabi"],
  "certifications": [
    "OpenCV Bootcamp - OpenCV University",
    "Graphic Design - DigiSkills.pk",
    "Freelancing - DigiSkills.pk",
    "Strategic Planning - HP Life"
  ],
  "education": {
    "degree": "Bachelor of Science in Artificial Intelligence (BS-AI)",
    "university": "COMSATS University Islamabad",
    "graduationYear": "2025",
    "fyp": "PIXIE – AI Assistant Robot"
  },
  "version": "1.2.0"
}
```

### 3.2 Set Security Rules
Go to Firestore → Rules and replace with:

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

### 3.3 Set Storage Rules
Go to Storage → Rules and replace with:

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

## Step 4: Authentication Setup

### 4.1 Enable Email/Password Authentication
1. Go to Authentication → Sign-in method
2. Enable "Email/Password"
3. Add your admin email: `hassanasim337@gmail.com`

### 4.2 Create Admin User
1. Go to Authentication → Users
2. Click "Add user"
3. Email: `hassanasim337@gmail.com`
4. Password: `account0.`

## Step 5: Gmail API Setup

### 5.1 Enable Gmail API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Enable Gmail API
4. Go to "Credentials"
5. Create OAuth 2.0 Client ID
6. Application type: Web application
7. Add authorized redirect URIs:
   - `http://localhost:3000` (for development)
   - `https://your-domain.com` (for production)

### 5.2 Generate Refresh Token
1. Use OAuth 2.0 Playground: https://developers.google.com/oauthplayground/
2. Select Gmail API v1
3. Select scope: `https://www.googleapis.com/auth/gmail.send`
4. Authorize and get refresh token
5. Add to your .env file

## Step 6: Build and Deploy

### 6.1 Install Dependencies
```bash
npm install
```

### 6.2 Build the Project
```bash
npm run build
```

### 6.3 Deploy to Firebase
```bash
firebase deploy
```

### 6.4 Verify Deployment
1. Check the hosting URL provided by Firebase
2. Test all functionality:
   - Navigation
   - Theme toggle
   - Contact form
   - Admin login
   - Gamification features

## Step 7: Post-Deployment Setup

### 7.1 Add Sample Projects
1. Go to your deployed site
2. Navigate to `/admin`
3. Login with admin credentials
4. Add sample projects with images

### 7.2 Upload Assets
1. Upload background video to `public/backgrounds/`
2. Upload profile image to `public/avatars/`
3. Upload achievement badges to `public/badges/`

### 7.3 Test Gmail Integration
1. Fill out the contact form
2. Check your email for the message
3. Verify the email formatting

## Step 8: Custom Domain (Optional)

### 8.1 Add Custom Domain
1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Enter your domain: `sufihassanasim.com`
4. Follow the verification steps

### 8.2 Update DNS Records
Add the following DNS records:
```
Type: A
Name: @
Value: 151.101.1.195

Type: A
Name: @
Value: 151.101.65.195

Type: CNAME
Name: www
Value: your-project.web.app
```

## Troubleshooting

### Common Issues

1. **Build fails**
   - Check environment variables
   - Ensure all dependencies are installed
   - Check for TypeScript errors

2. **Firebase connection fails**
   - Verify API keys in .env
   - Check Firestore rules
   - Ensure project ID is correct

3. **Gmail API fails**
   - Verify OAuth credentials
   - Check refresh token validity
   - Ensure Gmail API is enabled

4. **Images not loading**
   - Check Storage rules
   - Verify image URLs
   - Ensure images are uploaded

### Performance Optimization

1. **Enable compression**
   ```bash
   # Add to firebase.json
   {
     "hosting": {
       "headers": [
         {
           "source": "**",
           "headers": [
             {
               "key": "Content-Encoding",
               "value": "gzip"
             }
           ]
         }
       ]
     }
   }
   ```

2. **Add caching headers**
   ```bash
   # Add to firebase.json
   {
     "hosting": {
       "headers": [
         {
           "source": "**/*.@(js|css)",
           "headers": [
             {
               "key": "Cache-Control",
               "value": "max-age=31536000"
             }
           ]
         }
       ]
     }
   }
   ```

## Monitoring

### 1. Firebase Analytics
- Monitor user engagement
- Track page views
- Analyze user behavior

### 2. Performance Monitoring
- Check Core Web Vitals
- Monitor loading times
- Optimize based on data

### 3. Error Tracking
- Monitor console errors
- Track failed API calls
- Set up alerts

## Maintenance

### Regular Tasks
1. **Update dependencies** (monthly)
2. **Monitor performance** (weekly)
3. **Check error logs** (daily)
4. **Backup Firestore data** (weekly)

### Security Updates
1. **Update Firebase rules** as needed
2. **Rotate API keys** periodically
3. **Monitor access logs**
4. **Update dependencies** for security patches

---

**Your portfolio is now live! 🎉**

Visit your deployed site and start showcasing your AI expertise to the world.
