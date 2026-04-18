import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Upload, Clock, CheckCircle, Video, X } from 'lucide-react';

interface Doubt {
  id: string;
  text: string;
  subject: string;
  timestamp: string;
  status: 'pending' | 'in-review' | 'solved';
  teacherRequest?: {
    teacherName: string;
    teacherAvatar: string;
  };
}

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [doubtText, setDoubtText] = useState('');
  const [subject, setSubject] = useState('Math');
  const [doubts, setDoubts] = useState<Doubt[]>([
    {
      id: '1',
      text: 'How do I solve quadratic equations using the quadratic formula? I am confused about the discriminant part.',
      subject: 'Math',
      timestamp: '2 hours ago',
      status: 'in-review',
      teacherRequest: {
        teacherName: 'Ms. Priya',
        teacherAvatar: 'gradient-1',
      },
    },
    {
      id: '2',
      text: 'What is the difference between ionic and covalent bonds?',
      subject: 'Chemistry',
      timestamp: '1 day ago',
      status: 'solved',
    },
    {
      id: '3',
      text: 'Explain Newton\'s third law of motion with examples',
      subject: 'Physics',
      timestamp: '3 days ago',
      status: 'pending',
    },
  ]);

  const handlePostDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (doubtText.trim()) {
      const newDoubt: Doubt = {
        id: Date.now().toString(),
        text: doubtText,
        subject,
        timestamp: 'Just now',
        status: 'pending',
      };
      setDoubts([newDoubt, ...doubts]);
      setDoubtText('');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
            Pending
          </span>
        );
      case 'in-review':
        return (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            In Review
          </span>
        );
      case 'solved':
        return (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            Solved
          </span>
        );
      default:
        return null;
    }
  };

  const getAvatarGradient = (id: string) => {
    const gradients = [
      'from-purple-400 to-pink-600',
      'from-blue-400 to-blue-600',
      'from-green-400 to-emerald-600',
      'from-orange-400 to-red-600',
    ];
    return gradients[parseInt(id) % gradients.length];
  };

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
            <Link to="/student/dashboard" className="text-[#1A3FBB] font-medium">
              My Doubts
            </Link>
            <Link to="/student/history" className="text-gray-600 hover:text-[#1A3FBB] transition-colors">
              History
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 cursor-pointer"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-3">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
              <div className="flex flex-col items-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 mb-4"></div>
                <h3 className="text-xl font-bold mb-1">Rahul Sharma</h3>
                <p className="text-sm text-gray-600">Class 10, Science</p>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">Math</span>
                  <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm">Physics</span>
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">Chemistry</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Total Doubts</span>
                  <span className="font-bold text-[#1A3FBB]">47</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Solved</span>
                  <span className="font-bold text-green-600">44</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-9">
            <div className="bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] rounded-2xl p-8 mb-8 shadow-lg">
              <h2 className="text-2xl font-bold text-white mb-6">Post a New Doubt</h2>
              <form onSubmit={handlePostDoubt}>
                <textarea
                  value={doubtText}
                  onChange={(e) => setDoubtText(e.target.value)}
                  className="w-full px-4 py-3 bg-white/95 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-white focus:bg-white transition-all resize-none mb-4"
                  rows={4}
                  placeholder="Describe your doubt in detail..."
                  required
                />

                <div className="flex gap-4 items-center">
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="px-4 py-3 bg-white/95 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-white focus:bg-white transition-all"
                  >
                    <option>Math</option>
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Biology</option>
                    <option>English</option>
                    <option>History</option>
                  </select>

                  <button
                    type="button"
                    className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white border border-white/40 rounded-xl hover:bg-white/30 transition-all flex items-center gap-2"
                  >
                    <Upload size={20} />
                    Attach Image
                  </button>

                  <button
                    type="submit"
                    className="ml-auto px-8 py-3 bg-[#FF6B2B] text-white font-medium rounded-xl hover:bg-[#ff5a1a] transition-all shadow-md hover:shadow-lg"
                  >
                    Post Doubt
                  </button>
                </div>
              </form>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-1">My Doubts</h2>
              <p className="text-gray-600">Track all your questions and their status</p>
            </div>

            <div className="space-y-4">
              {doubts.map((doubt) => (
                <div
                  key={doubt.id}
                  className={`bg-white rounded-2xl p-6 shadow-md border-2 transition-all ${
                    doubt.teacherRequest
                      ? 'border-[#1A3FBB] shadow-lg shadow-blue-100'
                      : 'border-transparent hover:shadow-lg'
                  }`}
                >
                  {doubt.teacherRequest && (
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-4 border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {doubt.teacherRequest.teacherName} wants to connect
                            </div>
                            <div className="text-sm text-gray-600">via video call</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => navigate('/video-call')}
                            className="px-6 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-all flex items-center gap-2 shadow-md animate-pulse"
                          >
                            <Video size={18} />
                            Accept Call
                          </button>
                          <button className="px-6 py-2 bg-white text-gray-700 border border-gray-300 font-medium rounded-lg hover:bg-gray-50 transition-all">
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-gray-800 leading-relaxed mb-3">{doubt.text}</p>
                      <div className="flex items-center gap-4">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                          {doubt.subject}
                        </span>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock size={16} />
                          {doubt.timestamp}
                        </div>
                      </div>
                    </div>
                    <div>{getStatusBadge(doubt.status)}</div>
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
