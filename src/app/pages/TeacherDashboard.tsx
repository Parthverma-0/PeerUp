import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Clock, Star, CheckCircle, Video, MessageSquare } from 'lucide-react';

interface Doubt {
  id: string;
  studentName: string;
  subject: string;
  text: string;
  timestamp: string;
  status: 'open' | 'solved';
}

interface SolvedDoubt {
  id: string;
  studentName: string;
  subject: string;
  method: 'Video' | 'Chat';
  duration: string;
  date: string;
  rating: number;
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [openDoubts] = useState<Doubt[]>([
    {
      id: '1',
      studentName: 'Anonymous Student',
      subject: 'Math',
      text: 'How do I solve quadratic equations using the quadratic formula? I am confused about the discriminant part.',
      timestamp: '5 min ago',
      status: 'open',
    },
    {
      id: '2',
      studentName: 'Anonymous Student',
      subject: 'Physics',
      text: 'Explain Newton\'s third law of motion with real-world examples',
      timestamp: '12 min ago',
      status: 'open',
    },
    {
      id: '3',
      studentName: 'Anonymous Student',
      subject: 'Chemistry',
      text: 'What is the difference between ionic and covalent bonds? Need detailed explanation.',
      timestamp: '18 min ago',
      status: 'open',
    },
    {
      id: '4',
      studentName: 'Anonymous Student',
      subject: 'Math',
      text: 'Help with integration by parts. I don\'t understand when to use which part as u and dv.',
      timestamp: '25 min ago',
      status: 'solved',
    },
  ]);

  const [solvedDoubts] = useState<SolvedDoubt[]>([
    {
      id: '1',
      studentName: 'Rahul S.',
      subject: 'Math',
      method: 'Video',
      duration: '12 min',
      date: 'Today, 2:30 PM',
      rating: 5,
    },
    {
      id: '2',
      studentName: 'Priya K.',
      subject: 'Physics',
      method: 'Chat',
      duration: '8 min',
      date: 'Today, 1:15 PM',
      rating: 5,
    },
    {
      id: '3',
      studentName: 'Amit M.',
      subject: 'Chemistry',
      method: 'Video',
      duration: '15 min',
      date: 'Yesterday, 5:45 PM',
      rating: 4,
    },
    {
      id: '4',
      studentName: 'Sneha R.',
      subject: 'Math',
      method: 'Chat',
      duration: '10 min',
      date: 'Yesterday, 3:20 PM',
      rating: 5,
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-40">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#1A3FBB] to-[#2952d4] bg-clip-text text-transparent">
              PeerUp
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <Link to="/teacher/dashboard" className="text-[#1A3FBB] font-medium">
              Dashboard
            </Link>
            <Link to="/teacher/earnings" className="text-gray-600 hover:text-[#1A3FBB] transition-colors">
              Earnings
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 cursor-pointer"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600">Total Solved</h3>
              <CheckCircle className="text-green-500" size={24} />
            </div>
            <div className="text-3xl font-bold text-gray-900">247</div>
            <div className="text-sm text-gray-500 mt-1">+12 this week</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600">Avg Rating</h3>
              <Star className="text-yellow-500" size={24} />
            </div>
            <div className="text-3xl font-bold text-gray-900">4.8/5</div>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="fill-yellow-400 text-yellow-400" size={16} />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600">Active Today</h3>
              <Clock className="text-blue-500" size={24} />
            </div>
            <div className="text-3xl font-bold text-gray-900">8</div>
            <div className="text-sm text-gray-500 mt-1">sessions completed</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-1">Open Doubts Feed</h2>
              <p className="text-gray-600">Connect with students who need help</p>
            </div>

            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
              {openDoubts.map((doubt) => (
                <div
                  key={doubt.id}
                  className={`bg-white rounded-2xl p-6 shadow-md border border-gray-200 transition-all ${
                    doubt.status === 'open'
                      ? 'hover:shadow-lg hover:border-[#1A3FBB]'
                      : 'opacity-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                        <span className="text-sm text-gray-600">{doubt.studentName}</span>
                      </div>
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                        {doubt.subject}
                      </span>
                    </div>
                    {doubt.status === 'solved' && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                        Solved
                      </span>
                    )}
                  </div>

                  <p className="text-gray-800 leading-relaxed mb-4">{doubt.text}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock size={16} />
                      {doubt.timestamp}
                    </div>
                    {doubt.status === 'open' && (
                      <button
                        onClick={() => navigate('/video-call')}
                        className="px-6 py-2 bg-[#FF6B2B] text-white font-medium rounded-lg hover:bg-[#ff5a1a] transition-all shadow-md hover:shadow-lg"
                      >
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-1">My History</h2>
              <p className="text-gray-600">Your recently solved doubts</p>
            </div>

            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
              {solvedDoubts.map((doubt) => (
                <div
                  key={doubt.id}
                  className="bg-white rounded-2xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-600"></div>
                      <div>
                        <div className="font-medium text-gray-900">{doubt.studentName}</div>
                        <div className="text-sm text-gray-600">{doubt.subject}</div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`${
                            i < doubt.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                          size={16}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Method</div>
                      <div className="flex items-center gap-1 text-sm font-medium">
                        {doubt.method === 'Video' ? (
                          <Video size={16} className="text-[#1A3FBB]" />
                        ) : (
                          <MessageSquare size={16} className="text-[#1A3FBB]" />
                        )}
                        {doubt.method}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Duration</div>
                      <div className="text-sm font-medium">{doubt.duration}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Date</div>
                      <div className="text-sm font-medium">{doubt.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
