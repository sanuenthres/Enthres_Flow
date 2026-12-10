export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6">
      <p className="text-xl">Enthres</p>

      <div className="hidden md:flex gap-4 cursor-pointer ">
        <a href="#Features">Features</a>
        <a href="#About">About</a>
      </div>
      <div className="flex gap-2">
        <button className="bg-blue-300 px-4 py-2 rounded-xl cursor-pointer">
          Login
        </button>
        <button className="bg-blue-300 px-4 py-2 rounded-xl cursor-pointer">
          Sign up
        </button>
      </div>
    </nav>
  );
}
