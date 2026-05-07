import { useState, useEffect } from 'react';
import { db, auth } from '../firebaseConfig';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  orderBy,
  Timestamp,
  updateDoc,
  doc,
  deleteDoc,
  getDoc,
  getDocs,
  setDoc,
  arrayUnion,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import InviteModal from './InviteModal';
import UserProfile from './UserProfile';
import '../styles/Chatroom.css';

export default function Chatroom() {
  const { user, logout } = useAuth();
  const [chatrooms, setChatrooms] = useState([]);
  const [selectedChatroom, setSelectedChatroom] = useState(null);
  const [selectedChatroomData, setSelectedChatroomData] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [newChatroomName, setNewChatroomName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editingMessageText, setEditingMessageText] = useState('');
  const [replyToMessage, setReplyToMessage] = useState(null);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [emojiPickerMessageId, setEmojiPickerMessageId] = useState(null);

  const REACTION_EMOJIS = ['❤️', '😄', '😲', '😢', '😠', '👍'];

  // Fetch user's chatrooms
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'chatrooms'),
      where('members', 'array-contains', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const rooms = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setChatrooms(rooms);
    });

    return unsubscribe;
  }, [user]);

  // Fetch messages for selected chatroom
  useEffect(() => {
    if (!selectedChatroom) return;

    const q = query(
      collection(db, 'chatrooms', selectedChatroom, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    });

    return unsubscribe;
  }, [selectedChatroom]);

  // Fetch selected chatroom data (including members)
  useEffect(() => {
    if (!selectedChatroom) {
      setSelectedChatroomData(null);
      return;
    }

    const fetchChatroomData = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'chatrooms', selectedChatroom));
        if (docSnap.exists()) {
          setSelectedChatroomData(docSnap.data());
        }
      } catch (err) {
        console.error('Error fetching chatroom data:', err);
      }
    };

    fetchChatroomData();
  }, [selectedChatroom]);

  const createChatroom = async () => {
    const chatroomName = newChatroomName.trim();
    if (!chatroomName) return;

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'chatrooms'), {
        name: chatroomName,
        createdBy: user.uid,
        members: [user.uid],
        createdAt: Timestamp.now(),
      });
      console.log('Chatroom created:', docRef.id);
      setNewChatroomName('');
      setShowCreateModal(false);
      alert('Chatroom created successfully!');
    } catch (err) {
      console.error('Error creating chatroom:', err);
      alert('Error creating chatroom: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChatroom) return;

    try {
      // Sanitize message to prevent injection
      const sanitizedMessage = newMessage
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const messageData = {
        text: sanitizedMessage,
        sender: user.uid,
        senderEmail: user.email,
        timestamp: Timestamp.now(),
      };

      // Add replyTo if replying to a message
      if (replyToMessage) {
        messageData.replyTo = {
          id: replyToMessage.id,
          text: replyToMessage.text,
          senderEmail: replyToMessage.senderEmail,
        };
      }

      await addDoc(
        collection(db, 'chatrooms', selectedChatroom, 'messages'),
        messageData
      );
      setNewMessage('');
      setReplyToMessage(null); // Clear reply context after sending
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  const deleteMessage = async (messageId) => {
    if (!window.confirm('Delete this message?')) return;
    
    try {
      await deleteDoc(doc(db, 'chatrooms', selectedChatroom, 'messages', messageId));
      console.log('Message deleted');
    } catch (err) {
      console.error('Error deleting message:', err);
      alert('Error deleting message: ' + err.message);
    }
  };

  const startEditMessage = (messageId, currentText) => {
    setEditingMessageId(messageId);
    setEditingMessageText(currentText);
  };

  const saveEditMessage = async (messageId) => {
    if (!editingMessageText.trim()) return;

    try {
      const sanitizedText = editingMessageText
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      await updateDoc(doc(db, 'chatrooms', selectedChatroom, 'messages', messageId), {
        text: sanitizedText,
        isEdited: true,
        editedAt: Timestamp.now(),
      });
      setEditingMessageId(null);
      setEditingMessageText('');
      console.log('Message updated');
    } catch (err) {
      console.error('Error updating message:', err);
      alert('Error updating message: ' + err.message);
    }
  };

  const addReaction = async (messageId, emoji) => {
    try {
      const messageRef = doc(db, 'chatrooms', selectedChatroom, 'messages', messageId);
      const messageDoc = await getDoc(messageRef);
      const currentReactions = messageDoc.data().reactions || {};
      
      if (!currentReactions[emoji]) {
        currentReactions[emoji] = [];
      }
      if (!currentReactions[emoji].includes(user.uid)) {
        currentReactions[emoji].push(user.uid);
      }

      await updateDoc(messageRef, { reactions: currentReactions });
    } catch (err) {
      console.error('Error adding reaction:', err);
    }
  };

  const getFilteredMessages = () => {
    return messages.filter((msg) =>
      msg.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const leaveChatroom = async () => {
    if (!selectedChatroom) return;
    
    if (!window.confirm('Are you sure you want to leave this chatroom?')) {
      return;
    }

    try {
      const chatroomRef = doc(db, 'chatrooms', selectedChatroom);
      await updateDoc(chatroomRef, {
        members: chatrooms
          .find((r) => r.id === selectedChatroom)
          ?.members.filter((uid) => uid !== user.uid) || [],
      });
      setSelectedChatroom(null);
      alert('You left the chatroom');
    } catch (err) {
      console.error('Error leaving chatroom:', err);
      alert('Error leaving chatroom: ' + err.message);
    }
  };

  const deleteChatroom = async () => {
    if (!selectedChatroom || !selectedChatroomData) return;

    // Only creator can delete
    if (selectedChatroomData.createdBy !== user.uid) {
      alert('Only the chatroom creator can delete it');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this chatroom? This cannot be undone.')) {
      return;
    }

    try {
      // Delete all messages in the chatroom
      const messagesSnapshot = await getDocs(
        collection(db, 'chatrooms', selectedChatroom, 'messages')
      );
      for (const msgDoc of messagesSnapshot.docs) {
        await deleteDoc(doc(db, 'chatrooms', selectedChatroom, 'messages', msgDoc.id));
      }

      // Delete the chatroom
      await deleteDoc(doc(db, 'chatrooms', selectedChatroom));
      setSelectedChatroom(null);
      alert('Chatroom deleted successfully');
    } catch (err) {
      console.error('Error deleting chatroom:', err);
      alert('Error deleting chatroom: ' + err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  if (!user) return null;

  return (
    <div className="chatroom-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Chatrooms</h2>
          <button
            className="btn-create"
            onClick={() => setShowCreateModal(true)}
            title="Create new chatroom"
          >
            +
          </button>
        </div>

        <div className="chatroom-list">
          {chatrooms.map((room) => (
            <div
              key={room.id}
              className={`chatroom-item ${
                selectedChatroom === room.id ? 'active' : ''
              }`}
              onClick={() => setSelectedChatroom(room.id)}
            >
              <div className="room-name">{room.name}</div>
              <div className="room-members">
                {room.members?.length || 0} members
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main chat area */}
      <div className="chat-area">
        {selectedChatroom ? (
          <>
            <div className="chat-header">
              <div className="header-info">
                <div>
                  <h3>
                    {chatrooms.find((r) => r.id === selectedChatroom)?.name ||
                      'Chatroom'}
                  </h3>
                  <p className="user-email">{user.email}</p>
                  {selectedChatroomData && (
                    <p className="member-count">
                      {selectedChatroomData.members?.length || 0} members
                    </p>
                  )}
                </div>
              </div>
              <div className="header-actions">
                <button
                  className="btn-profile-header"
                  onClick={() => setShowUserProfile(true)}
                  title="View your profile"
                >
                  👤 Profile
                </button>
                <button
                  className="btn-invite-header"
                  onClick={() => setShowInviteModal(true)}
                  title="Invite members to this chatroom"
                >
                  👥 Invite
                </button>
                <button
                  className="btn-leave-header"
                  onClick={leaveChatroom}
                  title="Leave this chatroom"
                >
                  🚪 Leave
                </button>
                {selectedChatroomData?.createdBy === user.uid && (
                  <button
                    className="btn-delete-header"
                    onClick={deleteChatroom}
                    title="Delete this chatroom (creator only)"
                  >
                    🗑️ Delete
                  </button>
                )}
              </div>
            </div>

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <span className="search-result-count">
                  {getFilteredMessages().length} found
                </span>
              )}
            </div>

            {replyToMessage && (
              <div className="reply-context">
                <div className="reply-info">
                  Replying to: <strong>{replyToMessage.senderEmail}</strong>
                </div>
                <div className="reply-preview">{replyToMessage.text.substring(0, 100)}</div>
                <button
                  className="btn-cancel-reply"
                  onClick={() => setReplyToMessage(null)}
                >
                  ✕
                </button>
              </div>
            )}

            <div className="messages-container">
              {getFilteredMessages().map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${
                    msg.sender === user.uid ? 'sent' : 'received'
                  } ${editingMessageId === msg.id ? 'editing' : ''}`}
                >
                  <div className="message-header">
                    <span className="sender">{msg.senderEmail}</span>
                    <span className="timestamp">
                      {msg.timestamp?.toDate?.()?.toLocaleTimeString() || ''}
                      {msg.isEdited && <span className="edited-label">(edited)</span>}
                    </span>
                  </div>

                  {msg.replyTo && (
                    <div className="message-reply-quoted">
                      <div className="quoted-sender">↩️ {msg.replyTo.senderEmail}</div>
                      <div className="quoted-text">{msg.replyTo.text.substring(0, 80)}</div>
                    </div>
                  )}
                  
                  {editingMessageId === msg.id ? (
                    <div className="message-edit">
                      <input
                        type="text"
                        value={editingMessageText}
                        onChange={(e) => setEditingMessageText(e.target.value)}
                        className="edit-input"
                      />
                      <button
                        className="btn-save-edit"
                        onClick={() => saveEditMessage(msg.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn-cancel-edit"
                        onClick={() => setEditingMessageId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="message-text">{msg.text}</div>
                  )}

                  <div className="message-reactions">
                    {msg.reactions &&
                      Object.entries(msg.reactions).map(([emoji, users]) => (
                        <div
                          key={emoji}
                          className={`reaction ${
                            users.includes(user.uid) ? 'reacted' : ''
                          }`}
                          onClick={() => addReaction(msg.id, emoji)}
                          title={users.map((uid) => uid).join(', ')}
                        >
                          {emoji} {users.length}
                        </div>
                      ))}
                    <button
                      className="btn-reaction-add"
                      onClick={() => setEmojiPickerMessageId(emojiPickerMessageId === msg.id ? null : msg.id)}
                      title="Add reaction"
                    >
                      +
                    </button>
                    {emojiPickerMessageId === msg.id && (
                      <div className={`emoji-picker ${msg.sender === user.uid ? 'sent' : 'received'}`}>
                        {REACTION_EMOJIS.map((emoji) => (
                          <button
                            key={emoji}
                            className="emoji-option"
                            onClick={() => {
                              addReaction(msg.id, emoji);
                              setEmojiPickerMessageId(null);
                            }}
                            title={emoji}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="message-actions">
                    <button
                      className="btn-msg-reply"
                      onClick={() => setReplyToMessage(msg)}
                      title="Reply to this message"
                    >
                      ↩️ Reply
                    </button>

                    {msg.sender === user.uid && (
                      <>
                        <button
                          className="btn-msg-edit"
                          onClick={() => startEditMessage(msg.id, msg.text)}
                          title="Edit this message"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn-msg-delete"
                          onClick={() => deleteMessage(msg.id)}
                          title="Delete this message"
                        >
                          🗑️ Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form className="message-input-form" onSubmit={sendMessage}>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="message-input"
              />
              <button type="submit" className="btn-send">
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="empty-state">
            <p>Select a chatroom to start messaging</p>
          </div>
        )}
      </div>

      {/* Create chatroom modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Chatroom</h2>
            <input
              type="text"
              value={newChatroomName}
              onChange={(e) => setNewChatroomName(e.target.value)}
              placeholder="Chatroom name"
              className="modal-input"
            />
            <div className="modal-actions">
              <button
                className="btn-primary"
                onClick={createChatroom}
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
              <button
                className="btn-secondary"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite modal */}
      {showInviteModal && selectedChatroomData && (
        <InviteModal
          chatroomId={selectedChatroom}
          currentMembers={selectedChatroomData.members || []}
          onClose={() => setShowInviteModal(false)}
          onSuccess={() => {
            // Refresh chatroom data after invite
            const fetchChatroomData = async () => {
              const docSnap = await getDoc(doc(db, 'chatrooms', selectedChatroom));
              if (docSnap.exists()) {
                setSelectedChatroomData(docSnap.data());
              }
            };
            fetchChatroomData();
          }}
        />
      )}

      {/* User Profile modal */}
      {showUserProfile && <UserProfile user={user} onClose={() => setShowUserProfile(false)} />}
    </div>
  );
}
