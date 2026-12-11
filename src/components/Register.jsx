import { useState } from "react";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function submitHandler(e) {
    e.preventDefault();

    // input validation
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      return alert("Details are missing");
    }

    if (password.length < 8) {
      return alert("Password must be atleast 8 characters");
    }

    alert("Validation successful");
  }

  return (
    <form
      onSubmit={(e) => submitHandler(e)}
      className="flex bg-sky-200 justify-center items-center flex-col w-fit m-auto p-8 rounded-2xl"
    >
      {/* Main Texts */}
      <h1 className="text-2xl">Create your account</h1>
      <p>Get started with Enthres.</p>

      <label htmlFor="fullNameInp">Full name</label>
      <input
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        id="fullNameInp"
        className="text-center bg-slate-200 py-2 rounded-2xl border-2"
        type="text"
        placeholder="Enter your name"
      />

      <label htmlFor="userEmailInp">Email address</label>
      <input
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        id="userEmailInp"
        className="text-center bg-slate-200 py-2 rounded-2xl border-2"
        type="email"
        placeholder="Enter your email"
      />

      <label htmlFor="userPasswordInp">Password</label>
      <input
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        id="userPasswordInp"
        className="text-center bg-slate-200 py-2 rounded-2xl border-2"
        type="password"
        placeholder="Enter your password"
      />

      <button type="submit">Create account</button>
      <p>Already have an account?</p>
      <a href="#login">Log in</a>
    </form>
  );
}
