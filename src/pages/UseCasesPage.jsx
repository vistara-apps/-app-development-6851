import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { 
  Eye, 
  Bookmark, 
  BookmarkCheck,
  Filter,
  ExternalLink,
  TrendingUp,
  Shield,
  Coins,
  Package,
  Heart,
  Building,
  Gamepad2,
  Music
} from 'lucide-react';

const UseCasesPage = () => {
  const { user, updateUser } = useUser();
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedComplexity, setSelectedComplexity] = useState('all');

  const useCases = [
    {
      id: 1,
      title: 'Digital Identity Verification',
      description: 'Secure, tamper-proof identity management system that gives users control over their personal data',
      industry: 'fintech',
      complexity: 'intermediate',
      icon: Shield,
      gradient: 'from-blue-500 to-cyan-500',
      realWorldExample: 'Estonia\'s e-Residency program',
      benefits: ['Enhanced security', 'Reduced fraud', 'User privacy control'],
      companies: ['Microsoft', 'Accenture', 'Hyperledger'],
      saved: user?.savedUseCases?.includes(1) || false
    },
    {
      id: 2,
      title: 'Supply Chain Transparency',
      description: 'Track products from origin to consumer, ensuring authenticity and ethical sourcing',
      industry: 'supply-chain',
      complexity: 'beginner',
      icon: Package,
      gradient: 'from-green-500 to-emerald-500',
      realWorldExample: 'Walmart food traceability',
      benefits: ['Product authenticity', 'Ethical sourcing', 'Reduced counterfeiting'],
      companies: ['Walmart', 'De Beers', 'Everledger'],
      saved: user?.savedUseCases?.includes(2) || false
    },
    {
      id: 3,
      title: 'Decentralized Finance (DeFi)',
      description: 'Traditional financial services reimagined with smart contracts and cryptocurrency',
      industry: 'fintech',
      complexity: 'advanced',
      icon: Coins,
      gradient: 'from-yellow-500 to-orange-500',
      realWorldExample: 'Uniswap automated market maker',
      benefits: ['No intermediaries', 'Global accessibility', '24/7 availability'],
      companies: ['Uniswap', 'Compound', 'MakerDAO'],
      saved: user?.savedUseCases?.includes(3) || false
    },
    {
      id: 4,
      title: 'Healthcare Records Management',
      description: 'Secure, interoperable patient data sharing between healthcare providers',
      industry: 'healthcare',
      complexity: 'intermediate',
      icon: Heart,
      gradient: 'from-red-500 to-pink-500',
      realWorldExample: 'MedRec patient data platform',
      benefits: ['Data security', 'Interoperability', 'Patient control'],
      companies: ['Guardtime', 'MedRec', 'Patientory'],
      saved: user?.savedUseCases?.includes(4) || false
    },
    {
      id: 5,
      title: 'Real Estate Tokenization',
      description: 'Fractional ownership of real estate properties through blockchain tokens',
      industry: 'real-estate',
      complexity: 'advanced',
      icon: Building,
      gradient: 'from-purple-500 to-indigo-500',
      realWorldExample: 'RealT property tokenization',
      benefits: ['Fractional ownership', 'Liquidity', 'Global investment'],
      companies: ['RealT', 'Harbor', 'Polymath'],
      saved: user?.savedUseCases?.includes(5) || false
    },
    {
      id: 6,
      title: 'Gaming and NFTs',
      description: 'Ownership of in-game assets and characters that persist across different games',
      industry: 'gaming',
      complexity: 'beginner',
      icon: Gamepad2,
      gradient: 'from-teal-500 to-blue-500',
      realWorldExample: 'Axie Infinity play-to-earn',
      benefits: ['True ownership', 'Cross-game assets', 'Play-to-earn'],
      companies: ['Axie Infinity', 'The Sandbox', 'Decentraland'],
      saved: user?.savedUseCases?.includes(6) || false
    },
    {
      id: 7,
      title: 'Music Royalty Distribution',
      description: 'Fair and transparent royalty payments to artists and rights holders',
      industry: 'entertainment',
      complexity: 'intermediate',
      icon: Music,
      gradient: 'from-pink-500 to-rose-500',
      realWorldExample: 'Audius decentralized music platform',
      benefits: ['Fair compensation', 'Transparent payments', 'Direct artist support'],
      companies: ['Audius', 'Mycelia', 'Revelator'],
      saved: user?.savedUseCases?.includes(7) || false
    }
  ];

  const industries = [
    { value: 'all', label: 'All Industries', icon: TrendingUp },
    { value: 'fintech', label: 'Financial Technology', icon: Coins },
    { value: 'supply-chain', label: 'Supply Chain', icon: Package },
    { value: 'healthcare', label: 'Healthcare', icon: Heart },
    { value: 'real-estate', label: 'Real Estate', icon: Building },
    { value: 'gaming', label: 'Gaming', icon: Gamepad2 },
    { value: 'entertainment', label: 'Entertainment', icon: Music }
  ];

  const complexities = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const filteredUseCases = useCases.filter(useCase => {
    const industryMatch = selectedIndustry === 'all' || useCase.industry === selectedIndustry;
    const complexityMatch = selectedComplexity === 'all' || useCase.complexity === selectedComplexity;
    return industryMatch && complexityMatch;
  });

  const toggleSaveUseCase = (useCaseId) => {
    const savedUseCases = user?.savedUseCases || [];
    const isCurrentlySaved = savedUseCases.includes(useCaseId);
    
    const newSavedUseCases = isCurrentlySaved
      ? savedUseCases.filter(id => id !== useCaseId)
      : [...savedUseCases, useCaseId];
    
    updateUser({ savedUseCases: newSavedUseCases });
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Blockchain Use Case Visualizer
          </h1>
          <p className="text-lg text-gray-600">
            Explore real-world blockchain applications through interactive visualizations
          </p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="font-medium text-gray-700">Filters:</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {industries.map(industry => (
                    <option key={industry.value} value={industry.value}>
                      {industry.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Complexity</label>
                <select
                  value={selectedComplexity}
                  onChange={(e) => setSelectedComplexity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {complexities.map(complexity => (
                    <option key={complexity.value} value={complexity.value}>
                      {complexity.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Industry Quick Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <button
                key={industry.value}
                onClick={() => setSelectedIndustry(industry.value)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-all ${
                  selectedIndustry === industry.value
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-primary-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{industry.label}</span>
              </button>
            );
          })}
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUseCases.map((useCase) => {
            const Icon = useCase.icon;
            
            return (
              <div key={useCase.id} className="interactive-card group">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-r ${useCase.gradient} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <button
                    onClick={() => toggleSaveUseCase(useCase.id)}
                    className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    {useCase.saved ? (
                      <BookmarkCheck className="h-5 w-5 text-primary-600" />
                    ) : (
                      <Bookmark className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {useCase.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {useCase.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${getComplexityColor(useCase.complexity)}`}>
                    {useCase.complexity}
                  </span>
                  <span className="text-xs text-gray-500 capitalize">
                    {useCase.industry.replace('-', ' ')}
                  </span>
                </div>

                {/* Real-world Example */}
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <p className="text-xs text-gray-500 mb-1">Real-world example:</p>
                  <p className="text-sm font-medium text-gray-900">{useCase.realWorldExample}</p>
                </div>

                {/* Benefits */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Key benefits:</p>
                  <div className="flex flex-wrap gap-1">
                    {useCase.benefits.slice(0, 2).map((benefit, index) => (
                      <span
                        key={index}
                        className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                      >
                        {benefit}
                      </span>
                    ))}
                    {useCase.benefits.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{useCase.benefits.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action */}
                <Link
                  to={`/use-cases/${useCase.id}`}
                  className="block w-full bg-primary-500 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-primary-600 transition-colors group-hover:bg-primary-600"
                >
                  <div className="flex items-center justify-center">
                    <Eye className="h-4 w-4 mr-2" />
                    Explore Use Case
                  </div>
                </Link>

                {/* Companies */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">Used by:</p>
                  <div className="flex flex-wrap gap-1">
                    {useCase.companies.slice(0, 2).map((company, index) => (
                      <span
                        key={index}
                        className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                      >
                        {company}
                      </span>
                    ))}
                    {useCase.companies.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{useCase.companies.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredUseCases.length === 0 && (
          <div className="text-center py-12">
            <Eye className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No use cases found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters to see more use cases.</p>
            <button
              onClick={() => {
                setSelectedIndustry('all');
                setSelectedComplexity('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="card bg-gradient-to-r from-primary-50 to-blockchain-50 border-primary-200 max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Ready to build your own blockchain application?
            </h2>
            <p className="text-gray-600 mb-6">
              Explore our no-code templates to create blockchain apps based on these use cases.
            </p>
            <Link to="/templates" className="btn-primary inline-flex items-center">
              <ExternalLink className="h-4 w-4 mr-2" />
              Explore Templates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseCasesPage;