import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            LinkStack
          </Link>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-gray-600 hover:text-gray-900"
            >
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">
          All your links, <span className="text-blue-600">one page</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Create a beautiful link-in-bio page in seconds. Share your links on
          social media and let your audience discover everything you share.
        </p>
        <Link
          href="/auth/signup"
          className="inline-block px-8 py-4 bg-blue-600 text-white text-lg rounded-full hover:bg-blue-700 transition"
        >
          Create Your Page Free
        </Link>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-semibold mb-2">Unlimited Links</h3>
              <p className="text-gray-600">
                Add as many links as you need. No limits on your creativity.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Fully Customizable</h3>
              <p className="text-gray-600">
                Match your brand with custom colors, themes, and styles.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Analytics Ready</h3>
              <p className="text-gray-600">
                Track which links perform best with built-in insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
          <p className="text-gray-600 text-center mb-12">
            Start free, upgrade when you need more
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free */}
            <div className="border rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-4">
                $0<span className="text-lg text-gray-500">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-600">
                <li>✓ 5 links</li>
                <li>✓ Basic themes</li>
                <li>✓ Custom username</li>
                <li>✓ Mobile responsive</li>
              </ul>
              <Link
                href="/auth/signup"
                className="block text-center px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
              >
                Get Started
              </Link>
            </div>
            {/* Pro */}
            <div className="border-2 border-blue-600 rounded-2xl p-8 relative">
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-sm px-3 py-1 rounded-full -translate-y-1/2 mr-4">
                Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">
                $5<span className="text-lg text-gray-500">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-600">
                <li>✓ Unlimited links</li>
                <li>✓ All themes</li>
                <li>✓ Custom domain</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Priority support</li>
              </ul>
              <Link
                href="/auth/signup"
                className="block text-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Go Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          <p>© 2026 LinkStack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
