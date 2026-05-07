import { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import '../styles/UserProfile.css';

export default function UserProfile({ user, onClose }) {
  const [profileData, setProfileData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    bio: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'users', user.uid));
        if (docSnap.exists()) {
          setProfileData(docSnap.data());
          setFormData({
            username: docSnap.data().username || '',
            bio: docSnap.data().bio || '',
          });
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    };

    if (user?.uid) {
      fetchProfile();
    }
  }, [user]);

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        username: formData.username || user.email.split('@')[0],
        bio: formData.bio,
        updatedAt: new Date(),
      });
      setProfileData({
        ...profileData,
        username: formData.username,
        bio: formData.bio,
      });
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Error updating profile: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <h2>User Profile</h2>
          <button className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="profile-content">
          {isEditing ? (
            <div className="profile-edit-form">
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={user.email} disabled className="form-input" />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="Enter username"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  className="form-textarea"
                  rows="4"
                />
              </div>

              <div className="profile-actions">
                <button
                  className="btn-save-profile"
                  onClick={handleSaveProfile}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button className="btn-cancel-profile" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="profile-view">
              <div className="profile-info-item">
                <span className="profile-label">Email:</span>
                <span className="profile-value">{user.email}</span>
              </div>

              <div className="profile-info-item">
                <span className="profile-label">Username:</span>
                <span className="profile-value">
                  {profileData?.username || user.email.split('@')[0]}
                </span>
              </div>

              <div className="profile-info-item">
                <span className="profile-label">Bio:</span>
                <span className="profile-value">{profileData?.bio || 'No bio set'}</span>
              </div>

              <div className="profile-info-item">
                <span className="profile-label">Member Since:</span>
                <span className="profile-value">
                  {profileData?.createdAt?.toDate?.()?.toLocaleDateString() || 'Unknown'}
                </span>
              </div>

              <button className="btn-edit-profile" onClick={() => setIsEditing(true)}>
                ✏️ Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
