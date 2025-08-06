import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Code, 
  Lock, 
  CreditCard,
  Download,
  Eye,
  Star,
  Filter,
  ExternalLink,
  Zap,
  Package,
  Coins,
  Shield,
  Users,
  Building
} from 'lucide-react';

const TemplatesPage = () => {
  const { user, updateUser } = useUser();
  const { createSession } = usePaymentContext();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComplexity, setSelectedComplexity] = useState('all');
  const [isPaid, setIsPaid] = useState(false);

  const templates = [
    {
      id: 1,
      title: 'Decentralized Marketplace',
      description: 'Create a peer-to-peer marketplace with escrow functionality and reputation system',
      category: 'ecommerce',
      complexity: 'intermediate',
      icon: Package,
      gradient: 'from-green-500 to-emerald-500',
      features: ['Smart Contract Escrow', 'Reputation System', 'Crypto Payments', 'Dispute Resolution'],
      techStack: ['Ethereum', 'IPFS', 'React', 'Web3.js'],
      rating: 4.8,
      downloads: 1240,
      estimatedTime: '2-3 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-marketplace.example.com'
    },
    {
      id: 2,
      title: 'Supply Chain Tracker',
      description: 'Track products from manufacturing to delivery with QR code scanning',
      category: 'supply-chain',
      complexity: 'beginner',
      icon: Shield,
      gradient: 'from-blue-500 to-cyan-500',
      features: ['QR Code Generation', 'Product Journey Tracking', 'Verification System', 'Mobile App'],
      techStack: ['Hyperledger Fabric', 'Node.js', 'React Native', 'MongoDB'],
      rating: 4.6,
      downloads: 890,
      estimatedTime: '1-2 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-supply-chain.example.com'
    },
    {
      id: 3,
      title: 'DeFi Lending Platform',
      description: 'Build a decentralized lending and borrowing platform with liquidity pools',
      category: 'defi',
      complexity: 'advanced',
      icon: Coins,
      gradient: 'from-yellow-500 to-orange-500',
      features: ['Lending Pools', 'Interest Calculation', 'Collateral Management', 'Governance Token'],
      techStack: ['Solidity', 'Hardhat', 'React', 'The Graph'],
      rating: 4.9,
      downloads: 650,
      estimatedTime: '4-6 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-defi.example.com'
    },
    {
      id: 4,
      title: 'Digital Identity System',
      description: 'Self-sovereign identity management with verifiable credentials',
      category: 'identity',
      complexity: 'intermediate',
      icon: Users,
      gradient: 'from-purple-500 to-indigo-500',
      features: ['Self-Sovereign Identity', 'Verifiable Credentials', 'Privacy Controls', 'Multi-Chain Support'],
      techStack: ['DID', 'Veramo', 'React', 'IPFS'],
      rating: 4.7,
      downloads: 430,
      estimatedTime: '2-4 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-identity.example.com'
    },
    {
      id: 5,
      title: 'Real Estate Tokenization',
      description: 'Tokenize real estate properties for fractional ownership',
      category: 'real-estate',
      complexity: 'advanced',
      icon: Building,
      gradient: 'from-pink-500 to-rose-500',
      features: ['Property Tokenization', 'Fractional Ownership', 'Dividend Distribution', 'Voting Rights'],
      techStack: ['Ethereum', 'OpenZeppelin', 'React', 'Chainlink'],
      rating: 4.5,
      downloads: 320,
      estimatedTime: '3-5 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-realestate.example.com'
    },
    {
      id: 6,
      title: 'NFT Marketplace',
      description: 'Complete NFT marketplace with minting, trading, and royalty features',
      category: 'nft',
      complexity: 'intermediate',
      icon: Zap,
      gradient: 'from-teal-500 to-blue-500',
      features: ['NFT Minting', 'Auction System', 'Royalty Management', 'Collection Features'],
      techStack: ['Ethereum', 'OpenSea SDK', 'React', 'Pinata'],
      rating: 4.8,
      downloads: 980,
      estimatedTime: '2-3 weeks',
      price: 'Premium',
      demoUrl: 'https://demo-nft.example.com'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'supply-chain', label: 'Supply Chain' },
    { value: 'defi', label: 'DeFi' },
    { value: 'identity', label: 'Identity' },
    { value: 'real-estate', label: 'Real Estate' },
    { value: 'nft', label: 'NFT' }
  ];

  const complexities = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const filteredTemplates = templates.filter(template => {
    const categoryMatch = selectedCategory === 'all' || template.category === selectedCategory;
    const complexityMatch = selectedComplexity === 'all' || template.complexity === selectedComplexity;
    return categoryMatch && complexityMatch;
  });

  const handlePayment = async () => {
    try {
      await createSession("$5");
      setIsPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleTemplateDownload = (templateId) => {
    if (!isPaid) {
      handlePayment();
      return;
    }
    
    // Simulate download
    const projects = user?.projects || [];
    const newProject = {
      id: Date.now(),
      templateId,
      name: templates.find(t => t.id === templateId)?.title,
      createdAt: new Date().toISOString(),
      status: 'in-progress'
    };
    
    updateUser({ projects: [...projects, newProject] });
    alert('Template downloaded successfully! Check your dashboard.');
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Show payment gate for premium templates if not paid
  if (!isPaid) {
    return (
      <div className="min-h-screen pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card text-center max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-primary-500 to-blockchain-500 p-4 rounded-lg inline-block mb-6">
              <Lock className="h-12 w-12 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Blockchain App Templates
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Access professional-grade blockchain application templates with complete source code, 
              documentation, and deployment guides.
            </p>
            
            <div className="bg-gradient-to-r from-primary-50 to-blockchain-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Premium Template Library</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">What's Included:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Complete source code</li>
                    <li>• Smart contracts</li>
                    <li>• Frontend applications</li>
                    <li>• Deployment guides</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Template Categories:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• DeFi platforms</li>
                    <li>• NFT marketplaces</li>
                    <li>• Supply chain trackers</li>
                    <li>• Identity systems</li>
                  </ul>
                </div>
              </div>
              <div className="text-3xl font-bold text-primary-600 mb-2">$5</div>
              <p className="text-sm text-gray-500">One-time payment • Lifetime access</p>
            </div>
            
            <button
              onClick={handlePayment}
              className="btn-primary text-lg px-8 py-3 inline-flex items-center"
            >
              <CreditCard className="h-5 w-5 mr-2" />
              Unlock All Templates
            </button>
            
            <p className="text-sm text-gray-500 mt-4">
              30-day money-back guarantee • Secure blockchain payment
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Blockchain App Templates
          </h1>
          <p className="text-lg text-gray-600">
            Customizable no-code templates for building blockchain applications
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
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

        {/* Templates Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredTemplates.map((template) => {
            const Icon = template.icon;
            
            return (
              <div key={template.id} className="card hover:shadow-lg transition-all">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-r ${template.gradient} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                    <span className="bg-gradient-to-r from-primary-500 to-blockchain-500 text-white text-xs px-2 py-1 rounded-full">
                      {template.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {template.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {template.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${getComplexityColor(template.complexity)}`}>
                    {template.complexity}
                  </span>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{template.downloads} downloads</span>
                    <span>{template.estimatedTime}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {template.features.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                    {template.features.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{template.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {template.techStack.map((tech, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleTemplateDownload(template.id)}
                    className="flex-1 btn-primary flex items-center justify-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </button>
                  <a
                    href={template.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex items-center justify-center px-4"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Demo
                  </a>
                  <button className="btn-secondary flex items-center justify-center px-4">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters to see more templates.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedComplexity('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Support Section */}
        <div className="mt-16">
          <div className="card bg-gradient-to-r from-primary-50 to-blockchain-50 border-primary-200 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Need Help Getting Started?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our templates come with comprehensive documentation, video tutorials, 
              and community support to help you build your blockchain application.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                View Documentation
              </button>
              <button className="btn-secondary">
                Join Community
              </button>
              <button className="btn-secondary">
                Get Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;