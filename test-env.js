// Test the Environment module
const { env } = require('./dist/index.js');

console.log('🧪 Testing Environment Module\n');

console.log('📝 Get Environment Variables:');
console.log('  NODE_ENV:', env.getEnv('NODE_ENV', 'development'));
console.log('  PORT:', env.getEnv('PORT', 3000));
console.log('  DEBUG:', env.getEnv('DEBUG', false));

console.log('\n📋 Schema Validation Test:');

// Set some test environment variables
process.env.APP_NAME = 'HyperDev API';
process.env.APP_PORT = '8080';
process.env.DEBUG_MODE = 'true';
process.env.DB_CONFIG = '{"host":"localhost","port":27017}';

const schema = [
  { name: 'APP_NAME', type: 'string', required: true, description: 'Application name' },
  { name: 'APP_PORT', type: 'number', required: true, description: 'Application port' },
  { name: 'DEBUG_MODE', type: 'boolean', required: false, default: false, description: 'Debug mode' },
  { name: 'DB_CONFIG', type: 'json', required: false, description: 'Database configuration' },
  { name: 'SECRET_KEY', type: 'string', required: false, description: 'Secret key' },
];

console.log('  Validating environment variables...');

try {
  const results = env.checkEnv(schema);
  
  console.log('\n  Validation Results:');
  results.forEach((result) => {
    const status = result.errors && result.errors.length > 0 ? '❌' : '✅';
    const value = result.found ? result.raw : '(not set)';
    console.log(`    ${status} ${value}`);
  });

  // Get all validated variables
  console.log('\n  Configuration:');
  console.log(`    APP_NAME: ${env.getEnv('APP_NAME')}`);
  console.log(`    APP_PORT: ${env.getEnv('APP_PORT')}`);
  console.log(`    DEBUG_MODE: ${env.getEnv('DEBUG_MODE')}`);
  console.log(`    DB_CONFIG:`, env.getEnv('DB_CONFIG'));
  
} catch (error) {
  console.error('  ❌ Validation failed:', error.message);
}

console.log('\n✅ Environment tests complete!');