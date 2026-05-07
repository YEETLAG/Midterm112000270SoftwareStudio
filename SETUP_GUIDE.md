# ChatRoom App - Next Steps

## ✅ Completed
- [x] Vite + React project setup
- [x] Firebase authentication (Sign Up, Sign In)
- [x] Chatroom UI with message display
- [x] Message injection protection (XSS)
- [x] Basic responsive design

## 📋 TODO - Priority Order

### 1. Add Firebase Credentials (REQUIRED)
Edit `src/firebaseConfig.js` and replace:
- `YOUR_API_KEY`
- `YOUR_AUTH_DOMAIN`
- `YOUR_PROJECT_ID`
- `YOUR_STORAGE_BUCKET`
- `YOUR_MESSAGING_SENDER_ID`
- `YOUR_APP_ID`

Get these from Firebase Console → Project Settings → Your apps → Web

### 2. Test App Locally
```bash
npm run dev
```
Visit http://localhost:5173/

### 3. Add Advanced Features (Pick based on time)
- [ ] User Profile page (editable fields) — 10%
- [ ] Message operations (unsend, edit, search) — 10%
- [ ] Chrome notifications — 5%
- [ ] CSS animations — 2%
- [ ] Google sign-in — 1%

### 4. Add Member Invite System
- Allow users to invite others to chatrooms
- Show member list and invite button in chatroom

### 5. Bonus Features (if time permits)
- [ ] Reply to specific messages (6%) — most valuable
- [ ] Block user (2%)
- [ ] Message emoji reactions (3%)
- [ ] GIF sending (3%)
- [ ] Custom sticker drawing (10%)

### 6. Before Final Submission
- [ ] Test on mobile (responsive)
- [ ] Write README.md with setup steps
- [ ] Deploy to Firebase Hosting
- [ ] Create AI_reference.pdf if used
- [ ] Generate MD5 checksum
- [ ] Upload to FTP
- [ ] Submit to eeclass

## 🚀 To Run Dev Server
```bash
npm run dev
```

## 📦 To Build for Production
```bash
npm run build
```

## 📄 Project Structure
```
src/
├── components/
│   ├── Login.jsx           # Email login
│   ├── Signup.jsx          # Email signup
│   └── Chatroom.jsx        # Main chatroom with messages
├── context/
│   └── AuthContext.jsx     # Firebase auth state
├── styles/
│   ├── Auth.css            # Login/Signup styling
│   └── Chatroom.css        # Chatroom styling (responsive)
├── firebaseConfig.js       # Firebase config (UPDATE THIS!)
├── App.jsx                 # Main app routing
├── main.jsx                # Entry point with AuthProvider
└── index.css               # Global styles
```

## ⏰ Deadline Reminder
- **2026-05-07 at 23:59** (commit time)
- Missing README = -5 points
- Wrong submission format = -10 points
- node_modules in zip = -5 points
