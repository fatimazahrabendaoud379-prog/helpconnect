
function AuthModal({ isOpen, onClose, mode = "login" }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="auth-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <h2>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
        <p>Join the HelpConnect community.</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Demo form submitted!");
          onClose();
        }}>
          {mode === "register" && (
            <input type="text" placeholder="Full name" required />
          )}

          <input type="email" placeholder="Email address" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthModal;
