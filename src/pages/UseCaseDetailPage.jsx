import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import OpenAI from 'openai';
import { 
  ArrowLeft, 
  Eye, 
  Bookmark, 
  BookmarkCheck,
  ExternalLink,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Play,
  Pause
} from 'lucide-react';

const UseCaseDetailPage = () => {
  const { useCaseId } = useParams();
  const navigate = useNavigate();
  const { user, updateUser } = useUser();
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [aiInsights, setAiInsights] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Mock use case data
  const useCases = {
    1: {
      id: 1,
      title: 'Digital Identity Verification',
      description: 'Secure, tamper-proof identity management system that gives users control over their personal data',
      industry: 'fintech',
      complexity: 'intermediate',
      gradient: 'from-blue-500 to-cyan-500',
      realWorldExample: 'Estonia\'s e-Residency program',
      benefits: ['Enhanced security', 'Reduced fraud', 'User privacy control', 'Interoperability', 'Cost reduction'],
      challenges: ['Technical complexity', 'Regulatory compliance', 'User adoption', 'Privacy concerns'],
      companies: ['Microsoft', 'Accenture', 'Hyperledger', 'Sovrin Foundation'],
      marketSize: '$15.7B by 2025',
      adoptionRate: '23% in financial services',
      timeline: 'Early mainstream adoption',
      simulation: {
        title: 'Identity Verification Process',
        steps: [
          {
            title: 'User Registration',
            description: 'User creates a digital identity on the blockchain',
            actors: ['User', 'Identity Provider'],
            action: 'User submits identity documents for verification'
          },
          {
            title: 'Verification & Hashing',
            description: 'Identity data is verified and hashed on the blockchain',
            actors: ['Identity Provider', 'Blockchain Network'],
            action: 'Documents are verified and cryptographic hash is created'
          },
          {
            title: 'Service Request',
            description: 'User requests access to a service requiring identity verification',
            actors: ['User', 'Service Provider'],
            action: 'User initiates service request with identity proof'
          },
          {
            title: 'Verification Check',
            description: 'Service provider verifies identity against blockchain',
            actors: ['Service Provider', 'Blockchain Network'],
            action: 'Cryptographic verification confirms identity authenticity'
          },
          {
            title: 'Access Granted',
            description: 'User gains access to the requested service',
            actors: ['Service Provider', 'User'],
            action: 'Service access granted based on verified identity'
          }
        ]
      }
    },
    2: {
      id: 2,
      title: 'Supply Chain Transparency',
      description: 'Track products from origin to consumer, ensuring authenticity and ethical sourcing',
      industry: 'supply-chain',
      complexity: 'beginner',
      gradient: 'from-green-500 to-emerald-500',
      realWorldExample: 'Walmart food traceability',
      benefits: ['Product authenticity', 'Ethical sourcing', 'Reduced counterfeiting', 'Consumer trust', 'Regulatory compliance'],
      challenges: ['Implementation costs', 'Industry coordination', 'Data standardization', 'Technology adoption'],
      companies: ['Walmart', 'De Beers', 'Everledger', 'VeChain'],
      marketSize: '$6.2B by 2026',
      adoptionRate: '18% in retail',
      timeline: 'Rapid growth phase',
      simulation: {
        title: 'Product Journey Tracking',
        steps: [
          {
            title: 'Product Creation',
            description: 'Product is manufactured and registered on blockchain',
            actors: ['Manufacturer', 'Blockchain Network'],
            action: 'Product details and origin are recorded immutably'
          },
          {
            title: 'Supply Chain Movement',
            description: 'Product moves through various supply chain stages',
            actors: ['Distributors', 'Logistics Partners'],
            action: 'Each transfer is recorded with timestamps and locations'
          },
          {
            title: 'Quality Checks',
            description: 'Quality inspections are recorded at checkpoints',
            actors: ['Quality Inspectors', 'Regulatory Bodies'],
            action: 'Inspection results and certifications are added to record'
          },
          {
            title: 'Retail Arrival',
            description: 'Product reaches retail destination',
            actors: ['Retailer', 'Blockchain Network'],
            action: 'Final destination and availability status updated'
          },
          {
            title: 'Consumer Verification',
            description: 'Consumer can verify product authenticity',
            actors: ['Consumer', 'Mobile App'],
            action: 'QR code scan reveals complete product journey'
          }
        ]
      }
    }
  };

  const useCase = useCases[useCaseId];
  const isSaved = user?.savedUseCases?.includes(parseInt(useCaseId));

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  useEffect(() => {
    let interval;
    if (isSimulating && simulationStep < useCase?.simulation.steps.length - 1) {
      interval = setInterval(() => {
        setSimulationStep(prev => prev + 1);
      }, 3000);
    } else if (simulationStep >= useCase?.simulation.steps.length - 1) {
      setIsSimulating(false);
    }
    return () => clearInterval(interval);
  }, [isSimulating, simulationStep, useCase?.simulation.steps.length]);

  const generateAIInsights = async () => {
    setIsLoadingAI(true);
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a blockchain industry expert. Provide strategic insights about blockchain use cases, including market opportunities, implementation strategies, and future outlook."
          },
          {
            role: "user",
            content: `Provide strategic insights for the blockchain use case: "${useCase.title}" in the ${useCase.industry} industry. Include market opportunities, key success factors, and implementation recommendations.`
          }
        ],
        max_tokens: 400
      });
      
      setAiInsights(response.choices[0].message.content);
    } catch (error) {
      console.error('AI insights generation failed:', error);
      setAiInsights('Sorry, I couldn\'t generate insights right now. Please try again later.');
    } finally {
      setIsLoadingAI(false);
    }
  };

  const toggleSaveUseCase = () => {
    const savedUseCases = user?.savedUseCases || [];
    const newSavedUseCases = isSaved
      ? savedUseCases.filter(id => id !== parseInt(useCaseId))
      : [...savedUseCases, parseInt(useCaseId)];
    
    updateUser({ savedUseCases: newSavedUseCases });
  };

  const startSimulation = () => {
    setSimulationStep(0);
    setIsSimulating(true);
  };

  const pauseSimulation = () => {
    setIsSimulating(false);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setSimulationStep(0);
  };

  if (!useCase) {
    return (
      <div className="min-h-screen pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Use case not found</h1>
            <button
              onClick={() => navigate('/use-cases')}
              className="btn-primary"
            >
              Back to Use Cases
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentStep = useCase.simulation.steps[simulationStep];

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/use-cases')}
            className="flex items-center text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Use Cases
          </button>
          
          <button
            onClick={toggleSaveUseCase}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
              isSaved
                ? 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="h-5 w-5 mr-2" />
            ) : (
              <Bookmark className="h-5 w-5 mr-2" />
            )}
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>

        {/* Hero Section */}
        <div className={`bg-gradient-to-r ${useCase.gradient} rounded-2xl p-8 text-white mb-8`}>
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{useCase.title}</h1>
            <p className="text-xl opacity-90 mb-6">{useCase.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <TrendingUp className="h-8 w-8 mb-2" />
                <div className="text-sm opacity-80">Market Size</div>
                <div className="text-lg font-semibold">{useCase.marketSize}</div>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <Users className="h-8 w-8 mb-2" />
                <div className="text-sm opacity-80">Adoption Rate</div>
                <div className="text-lg font-semibold">{useCase.adoptionRate}</div>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <Clock className="h-8 w-8 mb-2" />
                <div className="text-sm opacity-80">Timeline</div>
                <div className="text-lg font-semibold">{useCase.timeline}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Interactive Simulation */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Interactive Simulation
                </h2>
                <div className="flex space-x-2">
                  {!isSimulating ? (
                    <button
                      onClick={startSimulation}
                      className="btn-primary flex items-center"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start
                    </button>
                  ) : (
                    <button
                      onClick={pauseSimulation}
                      className="btn-secondary flex items-center"
                    >
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </button>
                  )}
                  <button
                    onClick={resetSimulation}
                    className="btn-secondary"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {useCase.simulation.title}
              </h3>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{simulationStep + 1}/{useCase.simulation.steps.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`bg-gradient-to-r ${useCase.gradient} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${((simulationStep + 1) / useCase.simulation.steps.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Current Step */}
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <div className="flex items-center mb-3">
                  <div className="bg-primary-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                    {simulationStep + 1}
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">
                    {currentStep.title}
                  </h4>
                </div>
                <p className="text-gray-700 mb-4">{currentStep.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-gray-500 mb-2">Actors Involved</div>
                    <div className="flex flex-wrap gap-1">
                      {currentStep.actors.map((actor, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                        >
                          {actor}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 mb-2">Action</div>
                    <p className="text-sm text-gray-700">{currentStep.action}</p>
                  </div>
                </div>
              </div>

              {/* Step Navigation */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setSimulationStep(Math.max(0, simulationStep - 1))}
                  disabled={simulationStep === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous Step
                </button>
                <div className="flex space-x-2">
                  {useCase.simulation.steps.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSimulationStep(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index <= simulationStep 
                          ? 'bg-primary-500' 
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setSimulationStep(Math.min(useCase.simulation.steps.length - 1, simulationStep + 1))}
                  disabled={simulationStep === useCase.simulation.steps.length - 1}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Step
                </button>
              </div>
            </div>

            {/* Benefits & Challenges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Key Benefits
                </h3>
                <ul className="space-y-3">
                  {useCase.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="h-5 w-5 text-orange-500 mr-2" />
                  Implementation Challenges
                </h3>
                <ul className="space-y-3">
                  {useCase.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Real-world Implementation */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Real-world Implementation
              </h3>
              <div className="bg-gradient-to-r from-primary-50 to-blockchain-50 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Case Study: {useCase.realWorldExample}
                </h4>
                <p className="text-gray-700 mb-4">
                  This implementation demonstrates the practical application of blockchain technology
                  in {useCase.industry.replace('-', ' ')} industry, showcasing real benefits and lessons learned.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm bg-primary-100 text-primary-800 px-3 py-1 rounded-full">
                    Live Implementation
                  </span>
                  <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    Proven ROI
                  </span>
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    Scalable Solution
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
                  AI Strategic Insights
                </h3>
                <button
                  onClick={generateAIInsights}
                  disabled={isLoadingAI}
                  className="text-sm text-primary-600 hover:text-primary-700 disabled:opacity-50"
                >
                  {isLoadingAI ? 'Generating...' : 'Generate'}
                </button>
              </div>
              {aiInsights ? (
                <div className="text-sm text-gray-700 leading-relaxed">
                  {aiInsights}
                </div>
              ) : (
                <p className="text-sm text-gray-500 italic">
                  Click "Generate" to get AI-powered strategic insights about this use case.
                </p>
              )}
            </div>

            {/* Companies Using This */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Companies Using This
              </h3>
              <div className="space-y-3">
                {useCase.companies.map((company, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{company}</span>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </div>

            {/* Market Information */}
            <div className="card bg-gradient-to-br from-blockchain-50 to-primary-50 border-blockchain-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Market Overview
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-600">Total Market Size</div>
                  <div className="text-xl font-bold text-gray-900">{useCase.marketSize}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Current Adoption</div>
                  <div className="text-lg font-semibold text-gray-900">{useCase.adoptionRate}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Development Stage</div>
                  <div className="text-lg font-semibold text-gray-900">{useCase.timeline}</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Take Action
              </h3>
              <div className="space-y-3">
                <button className="w-full btn-primary">
                  Build Similar App
                </button>
                <button className="w-full btn-secondary">
                  Download Case Study
                </button>
                <button className="w-full btn-secondary">
                  Connect with Experts
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCaseDetailPage;