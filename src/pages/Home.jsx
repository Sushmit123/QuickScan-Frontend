import AddProduct from "../components/AddProduct";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F5F5" }}>
      {/* Header */}
      <header
        className="text-white shadow-lg"
        style={{ backgroundColor: "red" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center space-x-3">
            <div className="text-4xl">📦</div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Smart Billing System
              </h1>
              <p className="opacity-90 text-sm sm:text-base mt-1">
                Fast and accurate barcode product scanner and billing
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <AddProduct />
      </main>

      {/* Footer */}
      <footer
        className="border-t border-gray-200 mt-16 py-8"
        style={{ backgroundColor: "white" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gray-600 text-sm">
            <span className="font-semibold">Smart Billing System</span> - Built
            with modern web technologies
          </p>
        </div>
      </footer>
    </div>
  );
}
