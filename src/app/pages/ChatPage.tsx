import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Send, Image as ImageIcon, CheckCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'student' | 'teacher';
  text: string;
  timestamp: string;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'teacher',
      text: 'Hi! I can see your question about ionic and covalent bonds. Let me explain the key differences.',
      timestamp: '2:45 PM',
    },
    {
      id: '2',
      sender: 'teacher',
      text: 'Ionic bonds form when electrons are transferred from one atom to another, creating positive and negative ions. This typically happens between metals and non-metals.',
      timestamp: '2:46 PM',
    },
    {
      id: '3',
      sender: 'student',
      text: 'So in ionic bonding, one atom completely gives up electrons?',
      timestamp: '2:47 PM',
    },
    {
      id: '4',
      sender: 'teacher',
      text: 'Exactly! In contrast, covalent bonds form when atoms share electrons. This usually occurs between two non-metals. For example, H2O has covalent bonds.',
      timestamp: '2:48 PM',
    },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'student',
        text: message,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleMarkSolved = () => {
    navigate('/student/dashboard');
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

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div>
                <div className="font-medium">Ms. Anjali</div>
                <div className="text-sm text-gray-600">Chemistry Expert</div>
              </div>
            </div>
            <button
              onClick={handleMarkSolved}
              className="px-6 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <CheckCircle size={18} />
              Mark as Solved
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1440px] mx-auto px-8 py-8">
        <div className="grid grid-cols-2 gap-8 h-[calc(100vh-180px)]">
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 overflow-y-auto">
            <div className="mb-6">
              <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium">
                Chemistry
              </span>
              <h2 className="text-2xl font-bold mt-4 mb-4">Student's Doubt</h2>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-200">
              <p className="text-gray-800 leading-relaxed">
                What is the difference between ionic and covalent bonds? I need a detailed explanation
                with examples. Also, how do you determine which type of bond will form between two elements?
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="text-sm text-gray-600 mb-4">Attached Image:</div>
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center border border-gray-300">
                <ImageIcon className="text-gray-400" size={48} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-xl font-bold">Chat with Student</h3>
              <p className="text-sm text-gray-600 mt-1">
                Explain the concept and help the student understand
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-5 py-3 ${
                      msg.sender === 'student'
                        ? 'bg-blue-50 border border-blue-200'
                        : 'bg-white border-2 border-[#1A3FBB]'
                    }`}
                  >
                    <div className="text-sm leading-relaxed text-gray-800">{msg.text}</div>
                    <div className="text-xs text-gray-500 mt-2">{msg.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-6 border-t border-gray-200">
              <div className="flex gap-3 mb-3">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all flex items-center gap-2 text-sm"
                >
                  <ImageIcon size={18} />
                  Attach Image
                </button>
              </div>
              <div className="flex gap-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A3FBB] focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Type your explanation..."
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FF6B2B] text-white rounded-xl hover:bg-[#ff5a1a] transition-all shadow-md hover:shadow-lg flex items-center justify-center"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
