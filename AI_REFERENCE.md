# AI Reference Documentation

## Project: Firebase ChatRoom Application (Midterm Project)

### Summary
This project utilized AI assistance (GitHub Copilot) throughout development to accelerate implementation of core and advanced features. The AI provided code suggestions, architectural guidance, and debugging support.

---

## 1. Initial Project Setup & Structure

**File**: `src/main.jsx`, `src/App.jsx`, `vite.config.js`
**Scope**: Project initialization, React routing setup, Vite configuration
**Usage**: AI provided boilerplate for React + Vite project structure with Context API setup
**AI Contribution**: ~20% (generated starter code with minor modifications)

---

## 2. Firebase Authentication System

**Files**: 
- `src/context/AuthContext.jsx` (lines 1-100)
- `src/components/Login.jsx`
- `src/components/Signup.jsx`

**Scope**: Email/password authentication, user profile auto-save, legacy account migration
**Prompt Examples**:
- "Create a React context for Firebase authentication with signup and login functions"
- "Add user profile auto-save to Firestore when signup completes"
- "Migrate legacy authentication-only accounts to Firestore profiles on login"

**AI Contribution**: ~40% (generated core auth logic; user modified error handling, added Firestore sync)
**Modifications**: Added explicit user profile creation in Firestore, improved error messages

---

## 3. Chatroom Management System

**Files**: 
- `src/components/Chatroom.jsx` (lines 80-160)
- Database queries and real-time listeners

**Scope**: Create chatrooms, fetch user chatrooms, real-time message sync
**Prompt Examples**:
- "Create a function to fetch chatrooms where user is a member using Firestore"
- "Set up real-time message listener with onSnapshot"
- "Implement message sanitization to prevent XSS injection"

**AI Contribution**: ~35% (generated Firestore queries and listeners; user integrated with UI state)
**Modifications**: Added manual array filtering for search, customized message display format

---

## 4. Member Invitation System

**Files**: 
- `src/components/InviteModal.jsx`
- User search and member addition logic

**Scope**: Search users by email, add members to chatrooms, exclude existing members
**Prompt Examples**:
- "Create a modal to search all users in Firestore and add them to a chatroom"
- "Filter users client-side to exclude members already in the chatroom"
- "Use arrayUnion to add multiple users to a chatroom members array"

**AI Contribution**: ~45% (generated search logic and UI; user debugged user collection issue)
**Modifications**: Fixed user collection population issue, added search result highlighting

---

## 5. Message Operations (Edit/Delete/Search)

**Files**: 
- `src/components/Chatroom.jsx` (lines 210-280)
- Message rendering with operation buttons

**Scope**: Edit messages, delete messages, search message history
**Prompt Examples**:
- "Add edit and delete functions for messages with confirmation dialogs"
- "Implement message search/filter to find messages by text content"
- "Show (edited) label on modified messages with timestamp tracking"

**AI Contribution**: ~50% (generated edit/delete logic; user added search and UI styling)
**Modifications**: Added comprehensive search filtering, styled message edit UI, added confirmation dialogs

---

## 6. User Profile Component

**Files**: 
- `src/components/UserProfile.jsx` (full file)
- `src/styles/UserProfile.css` (full file)

**Scope**: View user profile, edit username and bio, display membership date
**Prompt Examples**:
- "Create a UserProfile component with view/edit modes"
- "Add form inputs for username and bio with save functionality"
- "Update user document in Firestore with profile changes"

**AI Contribution**: ~55% (generated component structure and form logic; user added modal integration)
**Modifications**: Integrated with AuthContext, added profile modal styling, added validation

---

## 7. Message Reactions System

**Files**: 
- `src/components/Chatroom.jsx` (lines 265-290, message rendering)
- Reaction data structure and click handlers

**Scope**: Add emoji reactions to messages, track who reacted, toggle reactions
**Prompt Examples**:
- "Add emoji reaction functionality to messages"
- "Store reactions as object with emoji keys and array of user UIDs"
- "Toggle user reaction when clicking on emoji"

**AI Contribution**: ~40% (generated reaction storage structure; user implemented UI and click handlers)
**Modifications**: Added reaction UI with visual feedback, implemented toggle logic

---

## 8. Reply-to-Message Feature

**Files**: 
- `src/components/Chatroom.jsx` (lines 320-360)
- Reply context display and button integration

**Scope**: Set reply context, display replied-to message preview, clear reply
**Prompt Examples**:
- "Add reply-to functionality where users can reference previous messages"
- "Show reply context with sender name and message preview"
- "Add button to cancel reply context"

**AI Contribution**: ~30% (generated reply context state; user implemented UI display and data flow)
**Modifications**: Added reply context visual styling, integrated with message input

---

## 9. Group Management (Leave/Delete)

**Files**: 
- `src/components/Chatroom.jsx` (lines 180-220)
- Leave and delete chatroom functions

**Scope**: Leave chatroom, delete chatroom (creator only), confirmation dialogs
**Prompt Examples**:
- "Add leave chatroom function that removes user from members array"
- "Add delete chatroom function visible only to creator"
- "Add confirmation dialog before destructive operations"

**AI Contribution**: ~35% (generated leave/delete logic; user added permission checks)
**Modifications**: Added creator-only visibility, improved error handling

---

## 10. Responsive CSS Styling

**Files**: 
- `src/styles/Chatroom.css` (entire file)
- `src/styles/UserProfile.css` (entire file)
- Media queries for mobile/tablet/desktop

**Scope**: Mobile-first responsive design, media breakpoints, button styling
**Prompt Examples**:
- "Create responsive CSS for chat interface with mobile and tablet breakpoints"
- "Style message bubbles, buttons, and modals with flexbox layout"
- "Add hover effects and transitions for better UX"

**AI Contribution**: ~50% (generated baseline styles; user customized colors and layouts)
**Modifications**: Fine-tuned color scheme, adjusted responsive breakpoints, added custom animations

---

## 11. Deployment & Build Configuration

**Files**: 
- `firebase.json`
- `vite.config.js`
- Build and deployment scripts

**Scope**: Configure Vite build, Firebase Hosting setup, environment variables
**Prompt Examples**:
- "Configure Vite to work with Firebase Hosting"
- "Set up firebase.json rewrites for SPA routing"

**AI Contribution**: ~25% (provided configuration templates; user adapted to project)
**Modifications**: Adjusted public path, added cache configuration

---

## 12. README & Documentation

**File**: `README.md`
**Scope**: Project documentation, setup instructions, feature list
**AI Contribution**: ~60% (generated structure and technical documentation)
**Modifications**: Added custom feature descriptions, formatting

---

## Summary Statistics

| Component | AI Contribution | User Contribution | Status |
|-----------|-----------------|-------------------|--------|
| Project Setup | 20% | 80% | ✅ Complete |
| Authentication | 40% | 60% | ✅ Complete |
| Chatroom System | 35% | 65% | ✅ Complete |
| Member Invites | 45% | 55% | ✅ Complete |
| Message Ops | 50% | 50% | ✅ Complete |
| User Profile | 55% | 45% | ✅ Complete |
| Reactions | 40% | 60% | ✅ Complete |
| Reply Feature | 30% | 70% | ✅ Complete |
| Leave/Delete | 35% | 65% | ✅ Complete |
| Styling | 50% | 50% | ✅ Complete |
| Deployment | 25% | 75% | ✅ Complete |
| Documentation | 60% | 40% | ✅ Complete |
| **TOTAL** | **39%** | **61%** | ✅ Complete |

---

## AI Tool Used

**Tool**: GitHub Copilot  
**Purpose**: Code generation, debugging assistance, architectural suggestions  
**Effectiveness**: Significantly accelerated development; especially helpful for Firebase integration patterns  
**Limitations**: Occasionally suggested suboptimal patterns; required human review and modification

---

## Key Modifications & Human Decision-Making

1. **User Collection Population Issue**: AI initially suggested only saving on signup; user added fallback in login for legacy accounts
2. **Search Implementation**: AI suggested Firestore query; user implemented client-side filtering for better UX
3. **XSS Protection**: AI provided basic sanitization; user enhanced with comprehensive tag escaping
4. **Responsive Design**: AI provided media queries; user customized breakpoints and button sizes
5. **Error Handling**: User significantly improved error messages and edge case handling throughout

---

## Conclusion

AI assistance (GitHub Copilot) provided valuable support in accelerating development, particularly for:
- Firebase configuration and database patterns
- React component structure and state management
- CSS styling and responsive design

However, the majority of the application logic, user experience decisions, and debugging were performed by the human developer. The AI served as a productivity tool rather than the primary architect of the solution.

---

**Submission Date**: May 7, 2026  
**Student ID**: 112000270  
**Project**: Midterm - Firebase ChatRoom Application
