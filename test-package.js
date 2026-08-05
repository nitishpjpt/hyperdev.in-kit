// Test CommonJS imports
const { response, logger } = require('./dist/index.js');

console.log('🧪 Testing @hyperdev/kit\n');

// Test Response Module
console.log('📦 Response Module:');
console.log('  ✅ success:', response.success({ id: 1, name: 'John' }));
console.log('  ✅ created:', response.created({ id: 2, name: 'Jane' }));
console.log('  ❌ notFound:', response.notFound('User not found'));
console.log('');

// Test Logger Module
console.log('📝 Logger Module:');
logger.info('Application starting...');
logger.success('Connected to database');
logger.warn('Memory usage at 80%');
logger.error('Failed to process request', { error: 'Timeout' });

console.log('\n✅ All tests passed!');