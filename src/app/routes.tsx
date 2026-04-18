import { createBrowserRouter } from 'react-router';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import VideoCallPage from './pages/VideoCallPage';
import ChatPage from './pages/ChatPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register',
    Component: RegisterPage,
  },
  {
    path: '/student/dashboard',
    Component: StudentDashboard,
  },
  {
    path: '/teacher/dashboard',
    Component: TeacherDashboard,
  },
  {
    path: '/video-call',
    Component: VideoCallPage,
  },
  {
    path: '/chat',
    Component: ChatPage,
  },
]);
