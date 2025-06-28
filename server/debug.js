const mongoose = require('mongoose');
const Deal = require('./models/Deal');
require('dotenv').config();

console.log('🔍 Debugging Deals API Issues...\n');

// Test 1: Check MongoDB connection
async function testConnection() {
  console.log('1. Testing MongoDB Connection...');
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/investintelligence', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000,
      maxPoolSize: 10,
      minPoolSize: 1,
      maxIdleTimeMS: 30000,
      retryWrites: true,
      w: 'majority',
      bufferCommands: false,
      bufferMaxEntries: 0
    });
    console.log('✅ MongoDB connected successfully');
    console.log('   Connection state:', mongoose.connection.readyState);
    console.log('   Database name:', mongoose.connection.name);
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    return false;
  }
}

// Test 2: Check if deals collection exists
async function checkCollection() {
  console.log('\n2. Checking Deals Collection...');
  try {
    const collections = await mongoose.connection.db.listCollections().toArray();
    const dealsCollection = collections.find(col => col.name === 'deals');
    
    if (dealsCollection) {
      console.log('✅ Deals collection exists');
      
      // Check collection stats
      const stats = await mongoose.connection.db.collection('deals').stats();
      console.log('   Document count:', stats.count);
      console.log('   Collection size:', Math.round(stats.size / 1024), 'KB');
    } else {
      console.log('⚠️  Deals collection does not exist (will be created on first insert)');
    }
    return true;
  } catch (error) {
    console.error('❌ Error checking collection:', error.message);
    return false;
  }
}

// Test 3: Try to create a test deal
async function testCreateDeal() {
  console.log('\n3. Testing Deal Creation...');
  try {
    const testDeal = new Deal({
      title: 'Debug Test Deal',
      company: 'Debug Company Inc.',
      amount: '1000000',
      type: 'equity',
      status: 'Active',
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      progress: 25,
      description: 'This is a debug test deal',
      highlights: ['Debug test', 'Testing functionality']
    });

    console.log('   Attempting to save deal...');
    const savedDeal = await testDeal.save();
    console.log('✅ Deal created successfully');
    console.log('   Deal ID:', savedDeal._id);
    console.log('   Title:', savedDeal.title);
    return savedDeal;
  } catch (error) {
    console.error('❌ Failed to create deal:', error.message);
    if (error.name === 'ValidationError') {
      console.log('   Validation errors:');
      Object.values(error.errors).forEach(err => {
        console.log('     -', err.message);
      });
    }
    return null;
  }
}

// Test 4: Try to fetch deals
async function testFetchDeals() {
  console.log('\n4. Testing Deal Fetching...');
  try {
    console.log('   Attempting to fetch all deals...');
    const deals = await Deal.find().lean();
    console.log('✅ Fetched deals successfully');
    console.log('   Number of deals:', deals.length);
    
    if (deals.length > 0) {
      console.log('   Sample deal:');
      console.log('     Title:', deals[0].title);
      console.log('     Company:', deals[0].company);
      console.log('     Status:', deals[0].status);
    }
    return deals;
  } catch (error) {
    console.error('❌ Failed to fetch deals:', error.message);
    return [];
  }
}

// Test 5: Test specific queries
async function testSpecificQueries() {
  console.log('\n5. Testing Specific Queries...');
  
  try {
    // Test active deals query
    console.log('   Testing active deals query...');
    const activeDeals = await Deal.find({ 
      status: 'Active',
      deadline: { $gt: new Date() }
    }).lean();
    console.log('✅ Active deals query successful');
    console.log('   Active deals count:', activeDeals.length);
  } catch (error) {
    console.error('❌ Active deals query failed:', error.message);
  }
  
  try {
    // Test count query
    console.log('   Testing count query...');
    const totalCount = await Deal.countDocuments();
    console.log('✅ Count query successful');
    console.log('   Total deals:', totalCount);
  } catch (error) {
    console.error('❌ Count query failed:', error.message);
  }
}

// Test 6: Check indexes
async function checkIndexes() {
  console.log('\n6. Checking Database Indexes...');
  try {
    const indexes = await Deal.collection.getIndexes();
    console.log('✅ Indexes retrieved successfully');
    console.log('   Number of indexes:', Object.keys(indexes).length);
    
    Object.keys(indexes).forEach(indexName => {
      const index = indexes[indexName];
      console.log(`   - ${indexName}:`, index.key);
    });
  } catch (error) {
    console.error('❌ Failed to check indexes:', error.message);
  }
}

// Test 7: Test model validation
async function testModelValidation() {
  console.log('\n7. Testing Model Validation...');
  
  // Test invalid deal
  try {
    const invalidDeal = new Deal({
      // Missing required fields
      title: '',
      company: '',
      amount: '',
      type: 'invalid_type',
      status: 'InvalidStatus',
      deadline: new Date(Date.now() - 24 * 60 * 60 * 1000), // Past date
      progress: 150, // Invalid progress
      description: ''
    });
    
    await invalidDeal.save();
    console.log('❌ Invalid deal was saved (validation not working)');
  } catch (error) {
    if (error.name === 'ValidationError') {
      console.log('✅ Model validation working correctly');
      console.log('   Validation errors caught:', Object.keys(error.errors).length);
    } else {
      console.error('❌ Unexpected error during validation test:', error.message);
    }
  }
}

// Main debug function
async function runDebug() {
  console.log('🚀 Starting comprehensive deals debugging...\n');
  
  // Test connection
  const connected = await testConnection();
  if (!connected) {
    console.log('\n❌ Cannot proceed without database connection');
    process.exit(1);
  }
  
  // Run all tests
  await checkCollection();
  await checkIndexes();
  await testModelValidation();
  await testCreateDeal();
  await testFetchDeals();
  await testSpecificQueries();
  
  console.log('\n✅ Debugging completed!');
  console.log('\n📋 Summary:');
  console.log('- Check the output above for any ❌ errors');
  console.log('- If all tests pass, the issue might be in the API routes');
  console.log('- If tests fail, the issue is in the database/model layer');
  
  // Close connection
  await mongoose.connection.close();
  console.log('\n🔌 Database connection closed');
}

// Run debug if this file is executed directly
if (require.main === module) {
  runDebug().catch(console.error);
}

module.exports = {
  testConnection,
  checkCollection,
  testCreateDeal,
  testFetchDeals,
  testSpecificQueries,
  checkIndexes,
  testModelValidation
};
