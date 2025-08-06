import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  Lock, 
  Play,
  Star,
  Filter
} from 'lucide-react';

const LessonsPage = () => {
  const { user } = useUser();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const lessons = [
    {
      id: 1,
      title: 'What is Blockchain?',
      description: 'Understand the fundamental concepts of blockchain technology',
      duration: '15 min',
      level: 'beginner',
      category: 'fundamentals',
      completed: user?.completedLessons?.includes(1) || false,
      rating: 4.8,
      prerequisites: [],
      free: true
    },
    {
      id: 2,
      title: 'How Transactions Work',
      description: 'Learn how blockchain transactions are processed and verified',
      duration: '20 min',
      level: 'beginner',
      category: 'fundamentals',
      completed: user?.completedLessons?.includes(2) || false,
      rating: 4.7,
      prerequisites: [1],
      free: true
    },
    {
      id: 3,
      title: 'Understanding Consensus Mechanisms',
      description: 'Explore different consensus algorithms like Proof of Work and Proof of Stake',
      duration: '25 min',
      level: 'intermediate',
      category: 'technical',
      completed: user?.completedLessons?.includes(3) || false,
      rating: 4.9,
      prerequisites: [1, 2],
      free: true
    },
    {
      id: 4,
      title: 'Smart Contracts Basics',
      description: 'Introduction to smart contracts and their applications',
      duration: '30 min',
      level: 'intermediate',
      category: 'development',
      completed: user?.completedLessons?.includes(4) || false,
      rating: 4.6,
      prerequisites: [1, 2, 3],
      free: false
    },
    {
      id: 5,
      title: 'DeFi Fundamentals',
      description: 'Understand decentralized finance and its key components',
      duration: '35 min',
      level: 'intermediate',
      category: 'applications',
      completed: user?.completedLessons?.includes(5) || false,
      rating: 4.8,
      prerequisites: [1, 2, 4],
      free: false
    },
    {
      id: 6,
      title: 'NFTs and Digital Assets',
      description: 'Learn about non-fungible tokens and digital asset management',
      duration: '25 min',
      level: 'beginner',
      category: 'applications',
      completed: user?.completedLessons?.includes(6) || false,
      rating: 4.5,
      prerequisites: [1, 2],
      free: false
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'fundamentals', label: 'Fundamentals' },
    { value: 'technical', label: 'Technical' },
    { value: 'development', label: 'Development' },
    { value: 'applications', label: 'Applications' }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const filteredLessons = lessons.filter(lesson => {
    const levelMatch = selectedLevel === 'all' || lesson.level === selectedLevel;
    const categoryMatch = selectedCategory === 'all' || lesson.category === selectedCategory;
    return levelMatch && categoryMatch;
  });

  const isLessonAccessible = (lesson) => {
    if (lesson.free) return true;
    return lesson.prerequisites.every(prereq => 
      user?.completedLessons?.includes(prereq)
    );
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'fundamentals': return 'bg-blue-100 text-blue-800';
      case 'technical': return 'bg-purple-100 text-purple-800';
      case 'development': return 'bg-indigo-100 text-indigo-800';
      case 'applications': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Blockchain 101 Interactive Lessons
          </h1>
          <p className="text-lg text-gray-600">
            Master blockchain fundamentals through gamified learning experiences
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="font-medium text-gray-700">Filters:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {levels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const isAccessible = isLessonAccessible(lesson);
            
            return (
              <div
                key={lesson.id}
                className={`card ${
                  isAccessible ? 'hover:shadow-md hover:border-primary-300 cursor-pointer' : 'opacity-60'
                } transition-all`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {lesson.completed ? (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    ) : isAccessible ? (
                      <Play className="h-6 w-6 text-primary-500" />
                    ) : (
                      <Lock className="h-6 w-6 text-gray-400" />
                    )}
                    {!lesson.free && (
                      <span className="bg-gradient-to-r from-primary-500 to-blockchain-500 text-white text-xs px-2 py-1 rounded-full">
                        Premium
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{lesson.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {lesson.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {lesson.description}
                </p>

                {/* Meta info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{lesson.duration}</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${getLevelColor(lesson.level)}`}>
                      {lesson.level}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(lesson.category)}`}>
                      {lesson.category}
                    </span>
                  </div>
                </div>

                {/* Action */}
                {isAccessible ? (
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className={`block w-full text-center py-2 px-4 rounded-lg font-medium transition-colors ${
                      lesson.completed
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                    }`}
                  >
                    {lesson.completed ? 'Review Lesson' : 'Start Lesson'}
                  </Link>
                ) : (
                  <div className="text-center py-2 px-4 bg-gray-100 text-gray-500 rounded-lg">
                    Complete prerequisites first
                  </div>
                )}

                {/* Prerequisites */}
                {lesson.prerequisites.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Prerequisites:</p>
                    <div className="flex flex-wrap gap-1">
                      {lesson.prerequisites.map(prereq => {
                        const prereqLesson = lessons.find(l => l.id === prereq);
                        return (
                          <span
                            key={prereq}
                            className={`text-xs px-2 py-1 rounded ${
                              user?.completedLessons?.includes(prereq)
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {prereqLesson?.title || `Lesson ${prereq}`}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredLessons.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No lessons found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more lessons.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonsPage;