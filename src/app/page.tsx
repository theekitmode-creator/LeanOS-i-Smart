import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-pink-50 to-blue-50">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            i-Smart
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-6 py-2 text-gray-700 font-semibold hover:text-orange-600 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/products"
              className="px-6 py-2 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold rounded-full hover:shadow-lg transition-all"
            >
              Explore
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Code the Future
            </h1>
            <p className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent mb-4">
              ปลายนิ้วเดียว เปลี่ยนโลกที่ลูกสร้าง
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Empower young minds to create amazing things with coding, robotics, and digital skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="px-8 py-4 bg-gradient-to-r from-orange-400 via-pink-400 to-red-400 text-white font-bold rounded-full hover:shadow-xl transition-all transform hover:scale-105 text-center"
              >
                Start Learning Now
              </Link>
              <Link
                href="#features"
                className="px-8 py-4 border-2 border-blue-500 text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-all text-center"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-yellow-300 via-pink-300 to-blue-300 rounded-3xl p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-5xl mb-2">💻</div>
                  <p className="font-bold text-gray-800">Code</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-5xl mb-2">🤖</div>
                  <p className="font-bold text-gray-800">Build</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-5xl mb-2">🎨</div>
                  <p className="font-bold text-gray-800">Create</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <div className="text-5xl mb-2">🌟</div>
                  <p className="font-bold text-gray-800">Shine</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            What You'll Learn
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">🧩</div>
              <h3 className="text-2xl font-bold text-orange-900 mb-3">Coding Basics</h3>
              <p className="text-orange-800">
                Learn programming fundamentals with fun, interactive lessons designed for beginners.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold text-pink-900 mb-3">Robotics</h3>
              <p className="text-pink-800">
                Build and program robots to solve real-world problems and complete exciting challenges.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">🎮</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Game Design</h3>
              <p className="text-blue-800">
                Create your own games and interactive experiences using modern game design tools.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-green-900 mb-3">Digital Art</h3>
              <p className="text-green-800">
                Explore digital creativity with animation, graphics, and multimedia design.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-purple-900 mb-3">AI & Automation</h3>
              <p className="text-purple-800">
                Discover artificial intelligence and learn how to automate tasks with code.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-gradient-to-br from-red-100 to-red-50 rounded-3xl p-8 hover:shadow-xl transition-all transform hover:scale-105">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-red-900 mb-3">Community</h3>
              <p className="text-red-800">
                Join a global community of young creators and collaborate on amazing projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-400 via-pink-400 to-red-400 py-20 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Choose from our amazing courses and begin coding today!
          </p>
          <Link
            href="/products"
            className="inline-block px-10 py-4 bg-white text-pink-600 font-bold text-lg rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Explore All Courses
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent mb-4">
                i-Smart
              </h3>
              <p className="text-gray-400">Empowering young minds to code the future.</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/products" className="hover:text-orange-400 transition-colors">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-orange-400 transition-colors">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <p className="text-gray-400">Email: hello@i-smart.com</p>
              <p className="text-gray-400">Phone: +1 (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 i-Smart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
