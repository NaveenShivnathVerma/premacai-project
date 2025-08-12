
function Header() {
  return (
    <header className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">PremacAI</h1>
        <p className="text-gray-600 text-sm md:text-base font-medium">
          Assessment Platform
        </p>
      </div>
    </header>
  );
}

export default Header;