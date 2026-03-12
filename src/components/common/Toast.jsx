// ===========================
// TOAST COMPONENT
// A temporary notification that appears and then fades out.
// Used for "Added to cart!" confirmations, etc.
// ===========================

import { useState, useEffect } from 'react';

export default function Toast({ message, type = 'default', onClose }) {
  // Auto-close after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(); // Tell the parent to hide us
    }, 3000);

    // Cleanup: cancel timer if component unmounts early
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast ${type === 'success' ? 'success' : ''}`}>
      {message}
    </div>
  );
}
