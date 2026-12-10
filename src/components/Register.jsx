export default function Register() {
  return (
    <form className="flex bg-sky-200 justify-center items-center flex-col w-fit m-auto p-8 rounded-2xl">
      {/* Main Texts */}
      <h1 className="text-2xl">Create your account</h1>
      <p>Get started with Enthres.</p>

      <label htmlFor="fullNameInp">Full name</label>
      <input
        id="fullNameInp"
        className="text-center bg-slate-200 py-2 rounded-2xl border-2"
        type="text"
        placeholder="Enter your name"
      />
      <label htmlFor="userEmailInp">Email address</label>
      <input
        id="userEmailInp"
        className="text-center bg-slate-200 py-2 rounded-2xl border-2"
        type="email"
        placeholder="Enter your email"
      />
      <label htmlFor="userPasswordInp">Password</label>
      <input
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
