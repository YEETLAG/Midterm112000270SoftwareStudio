# ChatRoom - Real-time Chat Application

## Core Features

✅ **Authentication** (5%) — Email/password signup and signin with profile auto-save  
✅ **Firebase Hosting** (5%) — Deployed at https://midterm112000270.web.app  
✅ **Firestore Database** (5%) — Real-time message sync and chatroom management  
✅ **Responsive Design** (5%) — Mobile, tablet, and desktop layouts  
✅ **Git Version Control** (5%) — Multiple commits with feature tracking  
✅ **Private Chatrooms** (10%) — Create and manage private chat spaces  
✅ **Real-time Messaging** (8%) — Instant message delivery and history  
✅ **Member Invites** (6%) — Search and add users to chatrooms  
✅ **XSS Protection** (1%) — Sanitized message text to prevent injection  
✅ **Leave/Delete Groups** (4%) — User and creator chatroom management  

## Advanced Features 

✅ **User Profile** (10%) — View and edit username, bio, and member info  
✅ **Message Operations** (10%) — Edit, delete, and search messages  
✅ **Message Reactions** (3%) — React to messages with emojis  
✅ **Reply to Message** (5%) — Quote and reply to specific messages  
✅ **Reply Context Display** — Visual indication when composing replies

## How to Use

### Getting Started
1. Sign Up
2. Create Chatroom
3. Invite Members
4. Send Messages
5. Edit/Delete
6. Reactions: Click + on any message to add emoji reactions
7. **View Profile**: Click Profile to edit your profile
8. **Leave/Delete**: Use **🚪 Leave** to exit a room or **🗑️ Delete** (chatroom creator only)

### Search Messages
- Use the search bar at the top of the chat area to filter messages by text

### Message Operations
- Edit
- Delete
- React
- Reply

### User Profile
- Click **👤 Profile** to view and edit your profile information
- Update username and bio
- View member since date

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/YEETLAG/Midterm112000270SoftwareStudio.git
cd Midterm_Project_112000270

# 2. Install dependencies
npm install

# 3. Create .env file with Firebase credentials
# (Firebase config is embedded in src/firebaseConfig.js for deployment)

# 4. Start development server
npm run dev

# The app will run at http://localhost:5173
```

### Firebase Configuration

The app uses Firebase with the following services:
- **Authentication**: Email/password auth
- **Firestore**: Real-time database for chatrooms and messages
- **Hosting**: Deployed at https://midterm112000270.web.app

Firebase credentials are configured in `src/firebaseConfig.js`:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBRPImKQyx-SGdjdpF7Wi0_qB-8Bp5zczs",
  authDomain: "midterm112000270.firebaseapp.com",
  projectId: "midterm112000270",
  storageBucket: "midterm112000270.appspot.com",
  messagingSenderId: "525525274948",
  appId: "1:525525274948:web:52e7d96e688d16a6e60f21"
};
```

### Build & Deploy

```bash
# Build for production
npm run build

# Deploy to Firebase Hosting
firebase deploy

# Or build and deploy in one command
firebase deploy --only hosting
```

### Breakpoints
- **Desktop**: 1920px and above (full layout)
- **Tablet**: 768px - 1919px (stacked sidebar)
- **Mobile**: Below 768px (optimized touch targets)

## Links

- **Live App**: https://midterm112000270.web.app
- **GitHub Repo**: https://github.com/YEETLAG/Midterm112000270SoftwareStudio
- **Firebase Console**: https://console.firebase.google.com/project/midterm112000270

---

**Last Updated**: May 7, 2026  
**Version**: 1.0.0 (Midterm Submission)
