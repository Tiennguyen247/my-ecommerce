// ===========================
// LOADING COMPONENT
// Shows a spinner while data is being fetched from the API.
// =========================== 

export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading-wrapper">
      {/* CSS animated spinner (see global.css .spinner) */}
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
}
