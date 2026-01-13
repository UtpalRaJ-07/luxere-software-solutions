# Firebase Setup Guide for LuxEre Job Applications

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `luxere-careers` (or any name you prefer)
4. Enable/disable Google Analytics as per your preference
5. Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get started"
3. Go to **Sign-in method** tab
4. Enable these providers:
   - **Google**: Click > Enable > Add project support email > Save
   - **GitHub**: 
     - Enable it
     - Copy the callback URL
     - Go to GitHub Developer Settings > OAuth Apps > New OAuth App
     - Set callback URL from Firebase
     - Copy Client ID and Client Secret back to Firebase
     - Save

## Step 3: Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode**
4. Select a location closest to your users (e.g., `asia-south1` for India)
5. Click "Enable"

## Step 4: Set Firestore Security Rules

Go to **Firestore Database > Rules** and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Job Applications - Anyone can create, only authenticated admins can read
    match /job_applications/{document=**} {
      // Allow anyone to submit applications
      allow create: if true;
      
      // Only allow reading if authenticated (for admin panel later)
      allow read, update, delete: if request.auth != null;
    }
    
    // Contact form submissions
    match /contact_submissions/{document=**} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

Click **Publish** to save the rules.

## Step 5: Create Firestore Indexes

Go to **Firestore Database > Indexes** and create these composite indexes:

### Index 1: Job Applications by Date
- Collection: `job_applications`
- Fields: 
  - `status` (Ascending)
  - `appliedAt` (Descending)
- Query scope: Collection

### Index 2: Job Applications by Position
- Collection: `job_applications`
- Fields:
  - `position` (Ascending)
  - `appliedAt` (Descending)
- Query scope: Collection

## Step 6: Get Your Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click **</>** (Web) to add a web app
4. Register app with nickname: `luxere-web`
5. Copy the `firebaseConfig` object

## Step 7: Update Your Website

Open `js/main.js` and find this section (around line 670):

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

Replace with your actual values from Firebase Console.

## Step 8: Test the Setup

1. Open your website
2. Open browser DevTools (F12)
3. Go to Console tab
4. You should see: `Firebase Connected!` in green
5. Try submitting a job application
6. Check Firebase Console > Firestore to see the submitted data

## Firestore Data Structure

Each job application will be stored with this structure:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "location": "Bangalore, India",
  "linkedin": "https://linkedin.com/in/johndoe",
  "github": "https://github.com/johndoe",
  "portfolio": "https://johndoe.dev",
  "resume": "https://drive.google.com/...",
  "qualification": "Bachelor's Degree",
  "college": "IIT Delhi",
  "graduationYear": "2024",
  "cgpa": "8.5 CGPA",
  "experienceLevel": "Fresher",
  "currentCompany": "",
  "currentRole": "",
  "noticePeriod": "Immediate",
  "position": "Frontend Developer",
  "expectedSalary": "50,000 INR",
  "skills": "React, Node.js, Python, AWS",
  "whyJoin": "I want to work on exciting projects...",
  "appliedAt": "2025-12-28T10:30:00.000Z",
  "status": "pending"
}
```

## Optional: Admin Dashboard

To view applications, you can:

1. **Firebase Console**: View data directly in Firestore
2. **Custom Admin Panel**: Build a React/Vue admin dashboard
3. **Firebase Extensions**: Use "Export Collections to BigQuery" for analytics

## Troubleshooting

### "Firebase not configured" message
- Check if you've replaced all placeholder values in firebaseConfig
- Ensure the Firebase scripts are loaded before main.js

### Authentication errors
- Make sure the authentication provider is enabled in Firebase Console
- Check if the OAuth callback URLs are correct

### Permission denied errors
- Check Firestore security rules
- Make sure the rules are published

## Support

For issues, contact: LuxEreSoftwareSolutions@gmail.com
