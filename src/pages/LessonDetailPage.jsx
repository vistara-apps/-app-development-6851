import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import OpenAI from 'openai';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Star,
  Play,
  Lock,
  Lightbulb,
  Target,
  Award,
  CreditCard
} from 'lucide-react';

const LessonDetailPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const { createSession } = usePaymentContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [aiExplanation, setAiExplanation] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  // Mock lesson data - in a real app, this would come from an API
  const lessons = {
    1: {
      id: 1,
      title: 'What is Blockchain?',
      description: 'Understand the fundamental concepts of blockchain technology',
      duration: '15 min',
      level: 'beginner',
      rating: 4.8,
      free: true,
      steps: [
        {
          title: 'Introduction to Blockchain',
          content: 'Blockchain is a distributed ledger technology that maintains a continuously growing list of records, called blocks, which are linked and secured using cryptography.',
          type: 'content'
        },
        {
          title: 'Key Properties',
          content: 'Blockchain has three key properties: Decentralization (no single point of control), Transparency (all transactions are visible), and Immutability (records cannot be altered).',
          type: 'content'
        },
        {
          title: 'Interactive Exercise',
          content: 'Let\'s test your understanding with a quick exercise.',
          type: 'quiz',
          question: 'Which of the following is NOT a key property of blockchain?',
          options: [
            'Decentralization',
            'Transparency',
            'Centralization',
            'Immutability'
          ],
          correct: 2
        }
      ]
    },
    2: {
      id: 2,
      title: 'How Transactions Work',
      description: 'Learn how blockchain transactions are processed and verified',
      duration: '20 min',
      level: 'beginner',
      rating: 4.7,
      free: true,
      steps: [
        {
          title: 'Transaction Lifecycle',
          content: 'A blockchain transaction goes through several stages: initiation, broadcasting, validation, confirmation, and finalization.',
          type: 'content'
        },
        {
          title: 'Digital Signatures',
          content: 'Digital signatures ensure that only the owner of a cryptocurrency can spend it. They use public-key cryptography to verify authenticity.',
          type: 'content'
        },
        {
          title: 'Understanding the Process',
          content: 'Test your knowledge about transaction processing.',
          type: 'quiz',
          question: 'What ensures that only the owner can spend their cryptocurrency?',
          options: [
            'Password protection',
            'Digital signatures',
            'Bank verification',
            'Government approval'
          ],
          correct: 1
        }
      ]
    },
    4: {
      id: 4,
      title: 'Smart Contracts Basics',
      description: 'Introduction to smart contracts and their applications',
      duration: '30 min',
      level: 'intermediate',
      rating: 4.6,
      free: false,
      steps: [
        {
          title: 'What are Smart Contracts?',
          content: 'Smart contracts are self-executing contracts with the terms directly written into code. They automatically execute when predetermined conditions are met.',
          type: 'content'
        },
        {
          title: 'Benefits and Use Cases',
          content: 'Smart contracts eliminate intermediaries, reduce costs, increase efficiency, and enable new business models in finance, insurance, real estate, and more.',
          type: 'content'
        },
        {
          title: 'Smart Contract Quiz',
          content: 'Test your understanding of smart contracts.',
          type: 'quiz',
          question: 'What is the main advantage of smart contracts?',
          options: [
            'They require government approval',
            'They eliminate the need for intermediaries',
            'They are only used for cryptocurrencies',
            'They work offline'
          ],
          correct: 1
        }
      ]
    }
  };

  const lesson = lessons[lessonId];
  const isLessonCompleted = user?.completedLessons?.includes(parseInt(lessonId));

  useEffect(() => {
    if (!lesson) return;
    
    if (isLessonCompleted) {
      setIsCompleted(true);
      setCurrentStep(lesson.steps.length - 1);
    }

    // Check if lesson is free or user has paid
    if (lesson.free) {
      setIsPaid(true);
    }
  }, [lesson, isLessonCompleted]);

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const handlePayment = async () => {
    try {
      await createSession("$2");
      setIsPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const generateAIExplanation = async (topic) => {
    setIsLoadingAI(true);
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a blockchain education expert. Provide clear, beginner-friendly explanations about blockchain concepts. Keep responses concise but informative."
          },
          {
            role: "user",
            content: `Explain "${topic}" in simple terms for someone new to blockchain. Include a real-world analogy.`
          }
        ],
        max_tokens: 300
      });
      
      setAiExplanation(response.choices[0].message.content);
    } catch (error) {
      console.error('AI explanation failed:', error);
      setAiExplanation('Sorry, I couldn\'t generate an explanation right now. Please try again later.');
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleStepComplete = () => {
    if (currentStep < lesson.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Lesson completed
      setIsCompleted(true);
      const completedLessons = user?.completedLessons || [];
      if (!completedLessons.includes(parseInt(lessonId))) {
        updateUser({
          completedLessons: [...completedLessons, parseInt(lessonId)]
        });
      }
    }
  };

  const handleQuizAnswer = (selectedOption) => {
    const currentQuiz = lesson.steps[currentStep];
    const isCorrect = selectedOption === currentQuiz.correct;
    
    setAnswers({
      ...answers,
      [currentStep]: { selected: selectedOption, correct: isCorrect }
    });

    // Auto-advance after a short delay
    setTimeout(() => {
      handleStepComplete();
    }, 1500);
  };

  if (!lesson) {
    return (
      <div className="min-h-screen pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Lesson not found</h1>
            <button
              onClick={() => navigate('/lessons')}
              className="btn-primary"
            >
              Back to Lessons
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show payment gate for premium lessons
  if (!lesson.free && !isPaid) {
    return (
      <div className="min-h-screen pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/lessons')}
            className="flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Lessons
          </button>

          <div className="card text-center max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-primary-500 to-blockchain-500 p-4 rounded-lg inline-block mb-6">
              <Lock className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
            <p className="text-gray-600 mb-6">{lesson.description}</p>
            
            <div className="bg-gradient-to-r from-primary-50 to-blockchain-50 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Premium Lesson</h3>
              <p className="text-gray-600 mb-4">
                This lesson is part of our premium content. Get access to advanced blockchain concepts and interactive exercises.
              </p>
              <div className="text-3xl font-bold text-primary-600 mb-2">$2</div>
              <p className="text-sm text-gray-500">One-time payment</p>
            </div>
            
            <button
              onClick={handlePayment}
              className="btn-primary text-lg px-8 py-3 inline-flex items-center"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Unlock Lesson
            </button>
            
            <p className="text-sm text-gray-500 mt-4">
              Secure payment powered by blockchain technology
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentStepData = lesson.steps[currentStep];
  const progress = ((currentStep + 1) / lesson.steps.length) * 100;

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/lessons')}
            className="flex items-center text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Lessons
          </button>
          
          {isCompleted && (
            <div className="flex items-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              Completed
            </div>
          )}
        </div>

        {/* Lesson Info */}
        <div className="card mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
              <p className="text-gray-600 mb-4">{lesson.description}</p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {lesson.duration}
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 mr-1 text-yellow-500" />
                  {lesson.rating}
                </div>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                  {lesson.level}
                </span>
              </div>
            </div>
            
            {!lesson.free && (
              <span className="bg-gradient-to-r from-primary-500 to-blockchain-500 text-white px-3 py-1 rounded-full text-sm">
                Premium
              </span>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-blockchain-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center space-x-2">
            {lesson.steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index <= currentStep 
                    ? 'bg-primary-500' 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {currentStepData.title}
              </h2>
              
              {currentStepData.type === 'content' ? (
                <div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {currentStepData.content}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => generateAIExplanation(currentStepData.title)}
                      className="flex items-center text-primary-600 hover:text-primary-700 text-sm"
                      disabled={isLoadingAI}
                    >
                      <Lightbulb className="h-4 w-4 mr-1" />
                      {isLoadingAI ? 'Generating...' : 'Get AI Explanation'}
                    </button>
                    
                    <button
                      onClick={handleStepComplete}
                      className="btn-primary"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-gray-700 mb-6">{currentStepData.content}</p>
                  
                  <div className="bg-primary-50 p-4 rounded-lg mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      {currentStepData.question}
                    </h3>
                    
                    <div className="space-y-2">
                      {currentStepData.options.map((option, index) => {
                        const isSelected = answers[currentStep]?.selected === index;
                        const isCorrect = index === currentStepData.correct;
                        const showResult = answers[currentStep] !== undefined;
                        
                        return (
                          <button
                            key={index}
                            onClick={() => handleQuizAnswer(index)}
                            disabled={showResult}
                            className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                              showResult
                                ? isCorrect
                                  ? 'border-green-500 bg-green-50 text-green-800'
                                  : isSelected
                                  ? 'border-red-500 bg-red-50 text-red-800'
                                  : 'border-gray-200 bg-gray-50 text-gray-600'
                                : 'border-gray-200 bg-white hover:border-primary-300 hover:bg-primary-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{option}</span>
                              {showResult && isCorrect && (
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    
                    {answers[currentStep] && (
                      <div className={`mt-4 p-3 rounded-lg ${
                        answers[currentStep].correct 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {answers[currentStep].correct 
                          ? '✅ Correct! Well done.' 
                          : '❌ Not quite right, but keep learning!'
                        }
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Explanation */}
            {aiExplanation && (
              <div className="card bg-gradient-to-br from-blockchain-50 to-primary-50 border-blockchain-200">
                <div className="flex items-center mb-3">
                  <Lightbulb className="h-5 w-5 text-blockchain-600 mr-2" />
                  <h3 className="font-semibold text-gray-900">AI Explanation</h3>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {aiExplanation}
                </p>
              </div>
            )}

            {/* Learning Objectives */}
            <div className="card">
              <div className="flex items-center mb-3">
                <Target className="h-5 w-5 text-primary-600 mr-2" />
                <h3 className="font-semibold text-gray-900">Learning Objectives</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  Understand core blockchain concepts
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  Apply knowledge through exercises
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  Build foundation for advanced topics
                </li>
              </ul>
            </div>

            {/* Completion Certificate */}
            {isCompleted && (
              <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <div className="flex items-center mb-3">
                  <Award className="h-5 w-5 text-green-600 mr-2" />
                  <h3 className="font-semibold text-gray-900">Congratulations!</h3>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  You've successfully completed this lesson. Your certificate is ready!
                </p>
                <button className="btn-secondary text-sm w-full">
                  Download Certificate
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonDetailPage;