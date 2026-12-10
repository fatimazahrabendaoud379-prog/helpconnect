
function Register() {
  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration demo successful!");
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Create Your Account</h2>
        <p>Become part of the HelpConnect community.</p>

        <input
          type="text"
          placeholder="Full name"
          required
        />

        <input
          type="email"
          placeholder="Email address"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}

export default Register;
