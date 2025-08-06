import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { 
  BookOpen, 
  Eye, 
  Code, 
  Trophy, 
  Clock, 
  Target,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useUser();

  const quickActions = [
    {
      icon: BookOpen,
      title: 'Continue Learning',
      description: 'Resume your blockchain lessons',
      link: '/lessons',
      color: 'primary'
    },
    {
      icon: Eye,
      title: 'Explore Use Cases',
      description: 'Discover real-world applications',
      link: '/use-cases',
      color: 'blockchain'
    },
    {
      icon: Code,
      title: 'Build Templates',
      description: 'Create blockchain applications',
      link: '/templates',
      color: 'green',
      premium: true
    }
  ];

  const recentLessons = [
    { id: 1, title: 'What is Blockchain?', progress: 100, completed: true },
    { id: 2, title: 'How Transactions Work', progress: 75, completed: false },
    { id: 3, title: 'Understanding Consensus', progress: 30, completed: false }
  ];

  const achievements = [
    { title: 'First Lesson Complete', icon: '🎯', earned: true },
    { title: 'Use Case Explorer', icon: '🔍', earned: true },
    { title: 'Template Builder', icon: '🏗️', earned: false },
    { title: 'Blockchain Master', icon: '👑', earned: false }
  ];

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-lg text-gray-600">
            Continue your blockchain learning journey
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold text-gray-900">
                {user?.completedLessons?.length || 0}
              </span>
            </div>
            <p className="text-gray-600">Lessons Completed</p>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Eye className="h-8 w-8 text-blockchain-500" />
              <span className="text-2xl font-bold text-gray-900">
                {user?.savedUseCases?.length || 0}
              </span>
            </div>
            <p className="text-gray-600">Use Cases Explored</p>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Code className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold text-gray-900">
                {user?.projects?.length || 0}
              </span>
            </div>
            <p className="text-gray-600">Projects Created</p>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <Target className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-bold text-gray-900">
                {user?.knowledgeLevel || 'Beginner'}
              </span>
            </div>
            <p className="text-gray-600">Knowledge Level</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <action.icon className={`h-6 w-6 text-${action.color}-500`} />
                      {action.premium && (
                        <span className="bg-gradient-to-r from-primary-500 to-blockchain-500 text-white text-xs px-2 py-1 rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{action.description}</p>
                    <div className="flex items-center text-sm text-primary-600 font-medium">
                      Get started
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Lessons */}
            <div className="card mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Recent Lessons</h2>
                <Link to="/lessons" className="text-primary-600 hover:text-primary-700 font-medium">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {recentLessons.map((lesson) => (
                  <div key={lesson.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {lesson.completed ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <Clock className="h-5 w-5 text-gray-400" />
                      )}
                      <span className="font-medium text-gray-900">{lesson.title}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 h-2 rounded-full transition-all"
                          style={{ width: `${lesson.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{lesson.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h2>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-lg ${
                      achievement.earned 
                        ? 'bg-green-50 border border-green-200' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <p className={`font-medium ${
                        achievement.earned ? 'text-green-800' : 'text-gray-600'
                      }`}>
                        {achievement.title}
                      </p>
                      {achievement.earned && (
                        <p className="text-sm text-green-600">Earned!</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Card */}
            <div className="card bg-gradient-to-br from-primary-50 to-blockchain-50 border-primary-200">
              <h3 className="font-semibold text-gray-900 mb-2">Learning Progress</h3>
              <p className="text-sm text-gray-600 mb-4">
                You're doing great! Keep up the momentum.
              </p>
              <div className="w-full bg-white rounded-full h-3 mb-2">
                <div className="bg-gradient-to-r from-primary-500 to-blockchain-500 h-3 rounded-full" style={{ width: '35%' }}></div>
              </div>
              <p className="text-sm text-gray-700">35% complete</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;