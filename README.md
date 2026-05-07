# ChatRoom - Real-time Chat Application

A modern, responsive Firebase-powered chatroom application built with React and Vite. Users can create private chatrooms, invite members, send real-time messages with edit/delete capabilities, and interact with message reactions and replies.

## 🎯 Core Features (50/50 points)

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

## 🚀 Advanced Features (28/45 points)

✅ **User Profile** (10%) — View and edit username, bio, and member info  
✅ **Message Operations** (10%) — Edit, delete, and search messages  
✅ **Message Reactions** (3%) — React to messages with emojis  
✅ **Reply to Message** (5%) — Quote and reply to specific messages  
✅ **Reply Context Display** — Visual indication when composing replies

## 📱 How to Use

### Getting Started
1. **Sign Up**: Create an account with email and password
2. **Create Chatroom**: Click the **+** button in the sidebar to create a new chatroom
3. **Invite Members**: Use the **👥 Invite** button to search and add users
4. **Send Messages**: Type messages and click **Send** to broadcast
5. **Edit/Delete**: Hover over your messages to see edit/delete options
6. **Reactions**: Click **+** on any message to add emoji reactions
7. **View Profile**: Click **👤 Profile** to edit your username and bio
8. **Leave/Delete**: Use **🚪 Leave** to exit a room or **🗑️ Delete** (creator only)

### Search Messages
- Use the search bar at the top of the chat area to filter messages by text
- Shows count of matching messages

### Message Operations
- **Edit**: Click ✏️ to modify your messages
- **Delete**: Click 🗑️ to permanently remove messages
- **React**: Click emoji + to add reactions to any message
- **Reply**: Reference previous messages with reply context

### User Profile
- Click **👤 Profile** to view and edit your profile information
- Update username and bio
- View member since date

## 🛠 Setup & Installation

### Prerequisites
- Node.js 16+
- npm 8+
- Firebase CLI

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

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth.jsx              # Authentication context provider
│   ├── Chatroom.jsx          # Main chat interface
│   ├── InviteModal.jsx       # User search and invite modal
│   ├── Login.jsx             # Login form
│   ├── Signup.jsx            # Signup form
│   └── UserProfile.jsx       # User profile modal
├── context/
│   └── AuthContext.jsx       # Global auth state management
├── styles/
│   ├── Auth.css              # Auth page styles
│   ├── Chatroom.css          # Chat interface styles
│   ├── InviteModal.css       # Invite modal styles
│   └── UserProfile.css       # Profile modal styles
├── firebaseConfig.js         # Firebase initialization
├── App.jsx                   # Main routing component
├── main.jsx                  # App entry point
└── index.css                 # Global styles
```

## 🗄 Firestore Schema

```
/chatrooms/{chatroomId}
  - name: string
  - createdBy: uid
  - members: array of uids
  - createdAt: timestamp
  - /messages/{messageId}
    - text: string (sanitized)
    - sender: uid
    - senderEmail: email
    - timestamp: timestamp
    - isEdited: boolean
    - editedAt: timestamp
    - reactions: { emoji: [uid, ...] }
    - replyTo: messageId (optional)

/users/{uid}
  - uid: string
  - email: string
  - username: string
  - bio: string
  - createdAt: timestamp
  - updatedAt: timestamp
```

## 🔒 Security & Validation

- **XSS Protection**: HTML tags stripped from messages
- **Firestore Rules**: Authenticated users only (test mode for development)
- **Data Persistence**: Messages and profiles auto-saved to Firestore
- **User Isolation**: Users only see chatrooms they're members of

## 🎨 Design & Responsiveness

### Breakpoints
- **Desktop**: 1920px and above (full layout)
- **Tablet**: 768px - 1919px (stacked sidebar)
- **Mobile**: Below 768px (optimized touch targets)

### Color Scheme
- Primary: #667eea (Purple)
- Secondary: #764ba2 (Dark Purple)
- Success: #4caf50 (Green)
- Danger: #d32f2f (Red)
- Background: #f5f5f5 (Light Gray)

## 📊 Performance

- **Build Size**: ~565KB gzipped
- **Modules**: 45 transformed
- **Framework**: React 18 + Vite 8.0.11
- **Real-time Sync**: Firebase Firestore listeners

## 🚀 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Technical Stack

- **Frontend**: React 18, Vite
- **Backend**: Firebase (Auth, Firestore, Hosting)
- **Styling**: CSS3 (Flexbox, Media Queries)
- **Version Control**: Git/GitHub

## 👥 Authors

Student ID: 112000270
Course: Software Studio - Midterm Project

## 📄 License

This project is for educational purposes.

## 🔗 Links

- **Live App**: https://midterm112000270.web.app
- **GitHub Repo**: https://github.com/YEETLAG/Midterm112000270SoftwareStudio
- **Firebase Console**: https://console.firebase.google.com/project/midterm112000270

---

**Last Updated**: May 7, 2026  
**Version**: 1.0.0 (Midterm Submission)
