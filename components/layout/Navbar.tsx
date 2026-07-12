export default function Navbar() {
  return (
    <header className="w-full border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold text-blue-600">
          AI Stock Advisor
        </h1>

        <nav className="flex gap-6">
          <a href="#">Home</a>
          <a href="#">Stocks</a>
          <a href="#">AI Analysis</a>
          <a href="#">News</a>
          <a href="#">Login</a>
        </nav>

      </div>
    </header>
  );
}