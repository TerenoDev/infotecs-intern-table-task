import React from 'react';
import './UserModal.css';

const UserModal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>{`${user.firstName} ${user.lastName}`}</h2>
          {user.image && (
            <img src={user.image} alt="avatar" className="user-avatar" />
          )}
        </div>
        
        <div className="modal-body">
          <div className="info-grid">
            <div className="info-item">
              <label>Возраст:</label>
              <span>{user.age}</span>
            </div>
            
            <div className="info-item">
              <label>Рост:</label>
              <span>{user.height} см</span>
            </div>
            
            <div className="info-item">
              <label>Вес:</label>
              <span>{user.weight} кг</span>
            </div>
            
            <div className="info-item">
              <label>Телефон:</label>
              <span>{user.phone}</span>
            </div>
            
            <div className="info-item">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>
            
            <div className="info-item full-width">
              <label>Адрес:</label>
              <span>
                {user.address?.address}, {user.address?.city}, {user.address?.state}, {user.address?.country} ({user.address?.postalCode})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModal;