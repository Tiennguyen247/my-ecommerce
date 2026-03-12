// ===========================
// FOOTER COMPONENT
// Simple footer shown at the bottom of every page.
// ===========================

export default function Footer() {
  // Get the current year dynamically
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>© {year} ShopReact — Built with React + Vite 🚀</p>
      <p style={{ marginTop: '6px', fontSize: '12px' }}>
        Powered by{' '}
        <a
          href="https://fakestoreapi.com"
          target="_blank"   // Open in new tab
          rel="noreferrer"  // Security best practice
          style={{ color: '#ff6600' }}
        >
          FakeStoreAPI
        </a>
      </p>
    </footer>
  );
}
