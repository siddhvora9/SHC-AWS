import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fadeIn, staggerContainer } from '@/lib/animations';
import { useEffect, useState } from 'react';
import { dealsAPI } from '@/services/api';
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const TransactionsPage = () => {
  const [allTransactions, setAllTransactions] = useState<any[]>([]);
  const [liveDeals, setLiveDeals] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all-industries");
  const [selectedType, setSelectedType] = useState("all-types");

  // Add back the sample deals array
  const sampleDeals = [
  {
    category: 'equity',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Series A Funding',
    company: 'Fintech & SaaS',
    amount: '$8.2M',
    description: 'Secured equity funding for a fintech startup delivering seamless cross-border payment solutions to SMEs through a cloud-based SaaS platform.',
    industry: 'Fintech & SaaS',
    date: 'March 2024'
  },
  {
    category: 'ma',
    image: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'M&A Advisory',
    company: 'Indian Cyber Security Company',
    amount: '$50M',
    description: 'Strategic acquisition of a niche Indian cybersecurity firm specializing in threat intelligence and endpoint security, enabling the buyer to enhance its enterprise-grade security offerings across APAC.',
    industry: 'Cyber Security',
    date: ''
  },
  {
    category: 'debt',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Debt Syndication',
    company: 'Steel Manufacturing Unit',
    amount: '$5M',
    description: 'Structured and syndicated working capital debt for a mid-sized steel manufacturer to expand production capacity and streamline raw material procurement.',
    industry: 'Manufacturing',
    date: ''
  },
  {
    category: 'equity',
    image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Pre-Series A',
    company: 'Deeptech & Robotics',
    amount: '$4.7M',
    description: 'Raised funds to support the development and commercialization of AI-driven robotic systems for industrial automation.',
    industry: 'Deeptech & Robotics',
    date: 'January 2024'
  },
  {
    category: 'debt',
    image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Growth Capital Financing',
    company: 'Logistics and Supply Chain',
    amount: '$10M',
    description: 'Arranged working capital financing for a rapidly growing logistics company to support fleet expansion.',
    industry: 'Logistics',
    date: ''
  },
  {
    category: 'ma',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Cross-Border Acquisition',
    company: 'Clinical Research Organization',
    amount: '$15M',
    description: 'Acquisition of a global CRO with a strong patient management platform, aimed at accelerating trial timelines and enhancing compliance in multi-country studies. This deal strengthens access to innovative trial protocols and improves patient-centric healthcare delivery.',
    industry: 'Healthcare – Clinical Trials',
    date: ''
  },
  {
    category: 'equity',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Growth Equity',
    company: 'Agritech',
    amount: '$6.9M',
    description: 'Growth capital raised for an agritech company innovating precision irrigation and crop monitoring tools for small and marginal farmers.',
    industry: 'Agritech',
    date: 'May 2024'
  },
  {
    category: 'equity',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    type: 'Series A',
    company: 'AI & SaaS',
    amount: '$9.3M',
    description: 'Closed Series A funding round for a B2B AI-powered SaaS company optimizing customer retention through predictive analytics.',
    industry: 'AI & SaaS',
    date: 'February 2024'
  }
];

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const deals = await dealsAPI.getAll();
        const mapped = deals.map((deal: any) => ({
          category: deal.type || 'N/A',
          image: 'https://via.placeholder.com/150',
          type: deal.type || 'N/A',
          company: deal.company || '',
          amount: deal.amount ? `$${Number(deal.amount).toLocaleString()}` : 'N/A',
          description: deal.description || '',
          industry: deal.industry || '',
          date: deal.deadline ? new Date(deal.deadline).toLocaleDateString() : '',
        }));
        setAllTransactions([...sampleDeals, ...mapped]);
        setLiveDeals(mapped);
        console.log('Live allTransactions:', [...sampleDeals, ...mapped]);
      } catch (error) {
        setAllTransactions([...sampleDeals]);
        setLiveDeals([]);
      }
    };
    fetchDeals();
  }, []);

  // Filters for live deals
  const liveIndustries = Array.from(new Set(liveDeals.map(t => t.industry)));
  const liveTypes = Array.from(new Set(liveDeals.map(t => t.type)));
  const filteredLiveDeals = liveDeals.filter(deal => {
    const matchesSearch = deal.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === "all-industries" || deal.industry === selectedIndustry;
    const matchesType = selectedType === "all-types" || deal.type === selectedType;
    return matchesSearch && matchesIndustry && matchesType;
  });

  return (
    <>
      <Helmet>
        <title>Recent Transactions | SHC Growth Partners</title>
        <meta name="description" content="Explore our portfolio of successful transactions across various industries. From equity funding to strategic acquisitions, view our track record." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-primary py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-white font-playfair font-bold text-4xl md:text-5xl mb-6 text-shadow">Recent Transactions</h1>
            <p className="text-white/90 text-lg md:text-xl">
              Explore our portfolio of successful deals across various industries and transaction types, showcasing our expertise and track record.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Transactions Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-primary mb-3">Our Track Record</h2>
            <div className="w-24 h-1 gold-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Browse through our successful transactions across various industries. Each deal represents our commitment to delivering exceptional results for our clients.
            </p>
          </motion.div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-10">
              <TabsTrigger value="all">All Transactions</TabsTrigger>
              <TabsTrigger value="equity">Equity</TabsTrigger>
              <TabsTrigger value="debt">Debt</TabsTrigger>
              <TabsTrigger value="ma">M&A</TabsTrigger>
              <TabsTrigger value="valuation">Valuation</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <TransactionGrid transactions={allTransactions} />
            </TabsContent>
            
            <TabsContent value="equity">
              <TransactionGrid transactions={allTransactions.filter(t => t.category === 'equity')} />
            </TabsContent>
            
            <TabsContent value="debt">
              <TransactionGrid transactions={allTransactions.filter(t => t.category === 'debt')} />
            </TabsContent>
            
            <TabsContent value="ma">
              <TransactionGrid transactions={allTransactions.filter(t => t.category === 'ma')} />
            </TabsContent>
            
            <TabsContent value="valuation">
              <TransactionGrid transactions={allTransactions.filter(t => t.category === 'valuation')} />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Live Deals Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-primary mb-3">Live Deals</h2>
            <div className="w-24 h-1 gold-gradient rounded-full mx-auto mb-6"></div>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Explore our currently active and recent deals, updated live from our admin panel.
            </p>
          </motion.div>

          {/* Filters for live deals */}
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search live deals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>
              <Select
                value={selectedIndustry}
                onValueChange={(value) => setSelectedIndustry(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Filter by industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-industries">All Industries</SelectItem>
                  {liveIndustries.map((industry, index) => (
                    <SelectItem key={index} value={industry || `industry-${index}`}>{industry || "Other"}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={selectedType}
                onValueChange={(value) => setSelectedType(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Filter by deal type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-types">All Types</SelectItem>
                  {liveTypes.map((type, index) => (
                    <SelectItem key={index} value={type || `type-${index}`}>{type || "Other"}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {/* Live Deals Grid - Using LiveDealGrid instead of TransactionGrid */}
          <LiveDealGrid transactions={filteredLiveDeals} />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          >
            <motion.div 
              variants={fadeIn('up', 'spring', 0.1, 0.6)}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-secondary font-bold text-4xl mb-2">₹500+</h3>
              <p className="text-primary font-playfair font-semibold text-xl mb-2">Crores</p>
              <p className="text-gray-600">Total transaction value facilitated</p>
            </motion.div>

            <motion.div 
              variants={fadeIn('up', 'spring', 0.2, 0.6)}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-secondary font-bold text-4xl mb-2">100+</h3>
              <p className="text-primary font-playfair font-semibold text-xl mb-2">Transactions</p>
              <p className="text-gray-600">Successfully completed deals</p>
            </motion.div>

            <motion.div 
              variants={fadeIn('up', 'spring', 0.3, 0.6)}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-secondary font-bold text-4xl mb-2">15+</h3>
              <p className="text-primary font-playfair font-semibold text-xl mb-2">Industries</p>
              <p className="text-gray-600">Sectors across our portfolio</p>
            </motion.div>

            <motion.div 
              variants={fadeIn('up', 'spring', 0.4, 0.6)}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <h3 className="text-secondary font-bold text-4xl mb-2">More than 90%</h3>
              <p className="text-primary font-playfair font-semibold text-xl mb-2">Retention</p>
              <p className="text-gray-600">Client retention rate</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

interface Transaction {
  category: string;
  image: string;
  type: string;
  company: string;
  amount: string;
  description: string;
  industry: string;
  date: string;
}

// New interface for live deals (without image requirement)
interface LiveDeal {
  category: string;
  type: string;
  company: string;
  amount: string;
  description: string;
  industry: string;
  date: string;
}

// Original TransactionGrid for sample deals (with images)
const TransactionGrid = ({ transactions }: { transactions: Transaction[] }) => {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {transactions.map((transaction: Transaction, index: number) => (
        <motion.div
          key={index}
          variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
        >
          <div className="h-48 bg-gray-50 relative overflow-hidden">
            <img 
              src={transaction.image} 
              alt={transaction.company} 
              className="w-full h-full object-cover transition duration-500 hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-primary/80 text-white py-2 px-4">
              <span className="text-sm font-medium">{transaction.type}</span>
            </div>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-playfair font-semibold text-lg text-primary">{transaction.company}</h3>
              <span className="text-secondary font-medium">{transaction.amount}</span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{transaction.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{transaction.industry}</span>
              <span className="text-sm text-gray-500">{transaction.date}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

// New LiveDealGrid component for live deals (without images)
const LiveDealGrid = ({ transactions }: { transactions: LiveDeal[] }) => {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {transactions.map((deal: LiveDeal, index: number) => (
        <motion.div
          key={index}
          variants={fadeIn('up', 'spring', index * 0.1, 0.75)}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
        >
          {/* Header with deal type badge */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4">
            <div className="flex justify-between items-center">
              <span className="text-white font-medium text-sm">{deal.type}</span>
              <span className="text-white font-bold text-lg">{deal.amount}</span>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <h3 className="font-playfair font-semibold text-xl text-primary mb-2">{deal.company}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{deal.description}</p>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <span className="inline-block w-2 h-2 bg-secondary rounded-full"></span>
                <span className="text-sm text-gray-600 font-medium">{deal.industry}</span>
              </div>
              {deal.date && (
                <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                  {deal.date}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TransactionsPage;
