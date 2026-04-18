import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mic, MicOff, Video, VideoOff, MonitorUp, MessageSquare, PhoneOff, Send } from 'lucide-react';

interface Message {
  id: string;
  sender: 'student' | 'teacher';
  text: string;
  timestamp: string;
}

export default function VideoCallPage() {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'teacher',
      text: 'Hi! Let me help you with the quadratic equation.',
      timestamp: '10:34 AM',
    },
    {
      id: '2',
      sender: 'student',
      text: 'Thank you! I\'m confused about the discriminant part.',
      timestamp: '10:35 AM',
    },
    {
      id: '3',
      sender: 'teacher',
      text: 'No problem. The discriminant is b² - 4ac. Let me explain...',
      timestamp: '10:35 AM',
    },
  ]);
  const [duration, setDuration] = useState('08:42');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'student',
        text: message,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleEndCall = () => {
    navigate('/student/dashboard');
  };

  return (
    <div className="fixed inset-0 bg-[#0D0D0D] flex flex-col">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-4 flex items-center justify-between border-b border-gray-700">
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm font-medium">
            Math
          </span>
          <div className="text-white">
            <div className="font-medium">Ms. Priya</div>
            <div className="text-sm text-gray-400">Expert Math Teacher</div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-white">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-lg font-mono">{duration}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex relative">
        <div className={`flex-1 flex items-center justify-center p-8 transition-all ${
          isChatOpen ? 'pr-4' : ''
        }`}>
          <div className="relative w-full h-full max-w-5xl">
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center border border-gray-700">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-5xl font-bold">P</span>
                </div>
                <div className="text-white text-2xl font-medium mb-2">Ms. Priya</div>
                <div className="text-gray-400">Teacher Video Feed</div>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 w-64 h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl overflow-hidden shadow-xl border-2 border-gray-600 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">R</span>
                </div>
                <div className="text-white text-sm font-medium">You</div>
              </div>
            </div>
          </div>
        </div>

        {isChatOpen && (
          <div className="w-96 bg-gray-900 border-l border-gray-700 flex flex-col">
            <div className="px-6 py-4 border-b border-gray-700">
              <h3 className="text-white font-medium text-lg">Live Chat</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.sender === 'student'
                        ? 'bg-[#1A3FBB] text-white'
                        : 'bg-white text-gray-900 border border-blue-200'
                    }`}
                  >
                    <div className="text-sm leading-relaxed">{msg.text}</div>
                    <div
                      className={`text-xs mt-1 ${
                        msg.sender === 'student' ? 'text-blue-200' : 'text-gray-500'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A3FBB] focus:border-transparent"
                  placeholder="Type a message..."
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-[#1A3FBB] text-white rounded-xl hover:bg-[#1532a3] transition-all"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-6 border-t border-gray-700">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-4">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isMuted
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isMuted ? (
              <MicOff className="text-white" size={24} />
            ) : (
              <Mic className="text-white" size={24} />
            )}
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              !isVideoOn
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {isVideoOn ? (
              <Video className="text-white" size={24} />
            ) : (
              <VideoOff className="text-white" size={24} />
            )}
          </button>

          <button className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-all">
            <MonitorUp className="text-white" size={24} />
          </button>

          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isChatOpen
                ? 'bg-[#1A3FBB] hover:bg-[#1532a3]'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <MessageSquare className="text-white" size={24} />
          </button>

          <div className="w-px h-12 bg-gray-700 mx-2"></div>

          <button
            onClick={handleEndCall}
            className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-all shadow-lg"
          >
            <PhoneOff className="text-white" size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
