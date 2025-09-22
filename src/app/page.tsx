 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-sky-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-yellow-500 text-white p-3 rounded-full shadow-lg hover:bg-yellow-600">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-sky-600 text-white p-3 rounded-full shadow-lg hover:bg-sky-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@intelligence.com" className="bg-yellow-500 text-white p-3 rounded-full shadow-lg hover:bg-yellow-600">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-sky-500 to-yellow-500 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Artificial Intelligence 🤖</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-100">
          Unlock the power of AI — shaping the future with intelligence, automation, and innovation.
        </p>
        <a
          href="#services"
          className="bg-white text-sky-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Discover More
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-sky-600">Our AI Features</h2>
          <p className="text-gray-600 mb-12">Innovative solutions powered by Artificial Intelligence.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-sky-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-yellow-600">🧠 Machine Learning</h3>
              <p>Smart models that learn and improve with data.</p>
            </div>
            <div className="p-6 bg-sky-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-yellow-600">💬 Natural Language</h3>
              <p>Human-like conversations and text generation.</p>
            </div>
            <div className="p-6 bg-sky-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-yellow-600">🤖 Automation</h3>
              <p>AI-driven automation for efficiency and growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Applications Section */}
      <section id="applications" className="py-20 px-6 bg-sky-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-yellow-600">Applications of AI</h2>
          <p className="text-gray-600 mb-12">Where AI is making a difference today.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🏥 Healthcare</h3>
              <p className="text-gray-600">AI diagnosis, medical predictions, and virtual assistants.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🚗 Self-Driving Cars</h3>
              <p className="text-gray-600">AI powering autonomous vehicles for safer travel.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">📊 Business Analytics</h3>
              <p className="text-gray-600">AI insights for smarter decision-making.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-sky-600">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are innovators driving the future with AI. Our mission is to create intelligent systems that transform industries and improve human lives.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-sky-50 rounded-xl shadow-md w-64">
              🚀 <h3 className="font-semibold mt-2">Innovation</h3>
            </div>
            <div className="p-6 bg-sky-50 rounded-xl shadow-md w-64">
              🔒 <h3 className="font-semibold mt-2">Security</h3>
            </div>
            <div className="p-6 bg-sky-50 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Global Impact</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-sky-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-yellow-600">Contact Us</h2>
          <p className="text-gray-600 mb-8">Want to explore AI solutions? Let’s connect!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@intelligence.com" className="text-sky-600">info@intelligence.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-sky-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-yellow-500 text-white py-3 px-6 rounded-full hover:bg-yellow-600 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Intelligence Hub. All rights reserved.</p>
        <p>📧 info@intelligence.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
