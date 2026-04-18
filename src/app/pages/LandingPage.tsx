import { Link } from 'react-router';
import { Play, Upload, Video, MessageSquare, Users, Award, Clock } from 'lucide-react';
import { Navbar } from '../components/Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative bg-gradient-to-br from-[#1A3FBB] via-[#2952d4] to-[#1A3FBB] text-white px-8 py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h1 className="text-6xl font-bold leading-tight mb-6">
              Get your doubts solved in 60 seconds, 24x7
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Connect instantly with expert teachers via live video or chat. Your personal learning companion, anytime, anywhere.
            </p>
            <Link
              to="/register?role=student"
              className="inline-block px-8 py-4 bg-[#FF6B2B] text-white rounded-xl hover:bg-[#ff5a1a] transition-all shadow-lg hover:shadow-xl font-medium text-lg"
            >
              Get Started Free
            </Link>

            <div className="flex gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-1">3.5M+</div>
                <div className="text-sm text-blue-100">Students</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-1">80K+</div>
                <div className="text-sm text-blue-100">Doubts Solved</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold mb-1">60K+</div>
                <div className="text-sm text-blue-100">Expert Teachers</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                <Play className="text-white/80" size={64} />
                <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
                  <span className="text-green-400 mr-2">●</span> Live Session
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                    <span className="text-sm font-medium">Ms. Priya</span>
                  </div>
                  <p className="text-xs text-gray-600">Expert Math Teacher</p>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600"></div>
                    <span className="text-sm font-medium">Rahul S.</span>
                  </div>
                  <p className="text-xs text-gray-600">Class 10 Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>
      </section>

      <section id="how-it-works" className="px-8 py-20 bg-gray-50">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 text-center mb-16">Get help in just 3 simple steps</p>

          <div className="grid grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] flex items-center justify-center mb-6">
                <Upload className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Post Your Doubt</h3>
              <p className="text-gray-600 leading-relaxed">
                Simply type your question or upload an image of the problem. Select the subject and our AI will match you instantly.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B2B] to-[#ff5a1a] flex items-center justify-center mb-6">
                <Video className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Teacher Connects</h3>
              <p className="text-gray-600 leading-relaxed">
                Get a notification when an expert teacher wants to help. Accept the video call or chat request instantly.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-6">
                <MessageSquare className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Learn Live or via Chat</h3>
              <p className="text-gray-600 leading-relaxed">
                Get personalized 1-on-1 help through live video or detailed chat explanations. Mark as solved when done!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">What Students Say</h2>

          <div className="grid grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "Amazing platform! I got my calculus doubt cleared in just 2 minutes. The teacher was super patient and explained everything step by step."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400"></div>
                  <div>
                    <div className="font-medium">Priya Sharma</div>
                    <div className="text-sm text-gray-600">Class 12, Science</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="for-teachers" className="px-8 py-20 bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] text-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
            <div className="grid grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl font-bold mb-6">Are you a Teacher?</h2>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  Join 60,000+ expert teachers earning money by helping students. Teach from anywhere, anytime with complete flexibility.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Earn ₹20,000 - ₹50,000/month</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Flexible working hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Work from home</span>
                  </div>
                </div>
                <Link
                  to="/register?role=teacher"
                  className="inline-block px-8 py-4 bg-[#FF6B2B] text-white rounded-xl hover:bg-[#ff5a1a] transition-all shadow-lg hover:shadow-xl font-medium text-lg"
                >
                  Join as Teacher
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <Award className="mb-3 text-yellow-300" size={40} />
                  <div className="text-3xl font-bold mb-2">4.8/5</div>
                  <div className="text-sm text-blue-100">Avg Rating</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <Users className="mb-3 text-green-300" size={40} />
                  <div className="text-3xl font-bold mb-2">60K+</div>
                  <div className="text-sm text-blue-100">Active Teachers</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <Clock className="mb-3 text-purple-300" size={40} />
                  <div className="text-3xl font-bold mb-2">24x7</div>
                  <div className="text-sm text-blue-100">Teaching Hours</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <svg className="mb-3 text-orange-300" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-3xl font-bold mb-2">₹350</div>
                  <div className="text-sm text-blue-100">Avg per Session</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-16 bg-[#1A3FBB] text-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">3.5M+</div>
              <div className="text-blue-200">Students Helped</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">80K+</div>
              <div className="text-blue-200">Doubts Solved Daily</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-blue-200">Success Rate</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">&lt;60s</div>
              <div className="text-blue-200">Avg Response Time</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 px-8 py-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] flex items-center justify-center">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <span className="text-2xl font-bold text-white">PeerUp</span>
              </div>
              <p className="text-sm">Making education accessible for everyone, everywhere.</p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Product</h4>
              <div className="space-y-2 text-sm">
                <div><a href="#" className="hover:text-white transition-colors">How it Works</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Pricing</a></div>
                <div><a href="#" className="hover:text-white transition-colors">FAQ</a></div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Company</h4>
              <div className="space-y-2 text-sm">
                <div><a href="#" className="hover:text-white transition-colors">About Us</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Careers</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Blog</a></div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Legal</h4>
              <div className="space-y-2 text-sm">
                <div><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Terms of Service</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Refund Policy</a></div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex justify-between items-center">
            <div className="text-sm">© 2026 PeerUp. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
