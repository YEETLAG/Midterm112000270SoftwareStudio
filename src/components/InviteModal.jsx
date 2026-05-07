import { useState } from 'react';
import { db } from '../firebaseConfig';
import { collection, query, where, getDocs, updateDoc, doc, arrayUnion } from 'firebase/firestore';
import '../styles/InviteModal.css';

export default function InviteModal({ chatroomId, currentMembers, onClose, onSuccess }) {
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const searchUsers = async () => {
    if (!searchEmail.trim()) {
      setSearchResults([]);
      return;
    }

    setLoading(true);
    try {
      // Query users collection and filter by email
      const snapshot = await getDocs(collection(db, 'users'));
      console.log('Total users in Firestore:', snapshot.size);
      
      const users = snapshot.docs
        .map((doc) => {
          const data = doc.data();
          console.log('User:', data.email, '| UID:', doc.id);
          return { uid: doc.id, ...data };
        })
        .filter(
          (user) =>
            user.email?.toLowerCase().includes(searchEmail.toLowerCase()) &&
            !currentMembers.includes(user.uid)
        );

      console.log('Filtered results:', users.length);
      setSearchResults(users);
    } catch (err) {
      console.error('Error searching users:', err);
      alert('Error searching users: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserSelection = (uid) => {
    setSelectedUsers((prev) =>
      prev.includes(uid) ? prev.filter((id) => id !== uid) : [...prev, uid]
    );
  };

  const addMembers = async () => {
    if (selectedUsers.length === 0) {
      alert('Select at least one user');
      return;
    }

    setLoading(true);
    try {
      const chatroomRef = doc(db, 'chatrooms', chatroomId);
      for (const uid of selectedUsers) {
        await updateDoc(chatroomRef, {
          members: arrayUnion(uid),
        });
      }
      alert(`Added ${selectedUsers.length} member(s) to chatroom!`);
      setSelectedUsers([]);
      setSearchEmail('');
      setSearchResults([]);
      onSuccess();
    } catch (err) {
      console.error('Error adding members:', err);
      alert('Error adding members: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="invite-modal-overlay" onClick={onClose}>
      <div className="invite-modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>Invite Members</h2>

        <div className="search-section">
          <input
            type="email"
            placeholder="Search by email"
            value={searchEmail}
            onChange={(e) => setSearchEmail(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchUsers()}
            className="invite-input"
          />
          <button onClick={searchUsers} disabled={loading} className="btn-search">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>

        <div className="results-section">
          {searchResults.length > 0 ? (
            <div className="user-list">
              {searchResults.map((user) => (
                <div key={user.uid} className="user-item">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.uid)}
                    onChange={() => toggleUserSelection(user.uid)}
                    id={`user-${user.uid}`}
                  />
                  <label htmlFor={`user-${user.uid}`}>
                    <strong>{user.email}</strong>
                  </label>
                </div>
              ))}
            </div>
          ) : searchEmail ? (
            <p className="no-results">No users found</p>
          ) : (
            <p className="placeholder">Enter an email to search</p>
          )}
        </div>

        {selectedUsers.length > 0 && (
          <div className="selected-count">
            {selectedUsers.length} user(s) selected
          </div>
        )}

        <div className="modal-actions">
          <button
            onClick={addMembers}
            disabled={loading || selectedUsers.length === 0}
            className="btn-invite"
          >
            {loading ? 'Adding...' : `Add Member(s)`}
          </button>
          <button onClick={onClose} className="btn-cancel">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
