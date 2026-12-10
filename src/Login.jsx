
function Login() {
  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login demo successful!");
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Welcome Back</h2>
        <p>Login to your HelpConnect account.</p>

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

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
