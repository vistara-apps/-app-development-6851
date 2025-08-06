import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { 
  BookOpen, 
  Eye, 
  Code, 
  ArrowRight, 
  Check,
  Zap,
  Users,
  Trophy
} from 'lucide-react';

const HomePage = () => {
  const { isAuthenticated, user } = useUser();

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Lessons',
      description: 'Learn blockchain fundamentals through gamified, step-by-step tutorials.',
      link: '/lessons'
    },
    {
      icon: Eye,
      title: 'Use Case Visualizer',
      description: 'Explore real-world blockchain applications through interactive visualizations.',
      link: '/use-cases'
    },
    {
      icon: Code,
      title: 'App Templates',
      description: 'Build blockchain apps with customizable no-code templates.',
      link: '/templates',
      premium: true
    }
  ];

  const benefits = [
    'No technical background required',
    'Learn at your own pace',
    'Interactive and engaging content',
    'Real-world applications',
    'Build actual blockchain projects'
  ];

  const stats = [
    { icon: Users, label: 'Active Learners', value: '10,000+' },
    { icon: BookOpen, label: 'Interactive Lessons', value: '50+' },
    { icon: Trophy, label: 'Completion Rate', value: '85%' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-50 to-blockchain-50 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-primary-500 to-blockchain-500 p-4 rounded-2xl">
                <Zap className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Demystify blockchain for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-blockchain-500">
                anyone, anytime
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Master blockchain fundamentals through AI-powered interactive lessons, 
              visualize real-world use cases, and build your own blockchain applications 
              without writing code.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary text-lg px-8 py-3">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              ) : (
                <Link to="/lessons" className="btn-primary text-lg px-8 py-3">
                  Start Learning Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              )}
              <Link to="/use-cases" className="btn-secondary text-lg px-8 py-3">
                Explore Use Cases
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-primary-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to master blockchain
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From basic concepts to building real applications, we've got you covered 
              with our comprehensive learning platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="interactive-card group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-primary-100 p-3 rounded-lg group-hover:bg-primary-200 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  {feature.premium && (
                    <span className="bg-gradient-to-r from-primary-500 to-blockchain-500 text-white text-xs px-2 py-1 rounded-full">
                      Premium
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <div className="flex items-center text-primary-600 font-medium">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why choose BlockchainBoost?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We believe blockchain education should be accessible to everyone, 
                regardless of technical background. Our platform makes complex 
                concepts simple and engaging.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="bg-green-100 p-1 rounded-full">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
                  <BookOpen className="h-8 w-8 text-primary-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">50+ Lessons</h4>
                  <p className="text-sm text-gray-600">Comprehensive curriculum</p>
                </div>
                <div className="card bg-gradient-to-br from-blockchain-50 to-blockchain-100 border-blockchain-200">
                  <Eye className="h-8 w-8 text-blockchain-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">Visual Learning</h4>
                  <p className="text-sm text-gray-600">Interactive visualizations</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                  <Code className="h-8 w-8 text-green-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">No-Code Tools</h4>
                  <p className="text-sm text-gray-600">Build without coding</p>
                </div>
                <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                  <Trophy className="h-8 w-8 text-purple-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">Gamified</h4>
                  <p className="text-sm text-gray-600">Earn achievements</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-primary-500 to-blockchain-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to boost your blockchain knowledge?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of learners who are already mastering blockchain technology.
          </p>
          <Link
            to="/lessons"
            className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-8 rounded-lg text-lg transition-colors inline-flex items-center"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;