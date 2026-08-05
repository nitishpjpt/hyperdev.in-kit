const { validator } = require('./dist/index.js');

console.log('🧪 Testing Validator Module\n');

console.log('📧 Email Validation:');
console.log('  test@example.com:', validator.isEmail('test@example.com')); // true
console.log('  invalid-email:', validator.isEmail('invalid-email')); // false
console.log('  test@gmail.com:', validator.isEmail('test@gmail.com')); // true

console.log('\n🔗 URL Validation:');
console.log('  https://google.com:', validator.isURL('https://google.com')); // true
console.log('  not-a-url:', validator.isURL('not-a-url')); // false

console.log('\n📱 Phone Validation:');
console.log('  +1234567890:', validator.isPhone('+1234567890')); // true
console.log('  123-456-7890:', validator.isPhone('123-456-7890')); // true

console.log('\n🔐 Password Validation:');
console.log('  Pass123!:', validator.isStrongPassword('Pass123!')); // true
console.log('  weak:', validator.isStrongPassword('weak')); // false

console.log('\n🔢 UUID Validation:');
console.log('  550e8400-e29b-41d4-a716-446655440000:', 
  validator.isUUID('550e8400-e29b-41d4-a716-446655440000')); // true
console.log('  invalid-uuid:', validator.isUUID('invalid-uuid')); // false

console.log('\n🗄️ MongoDB ID Validation:');
console.log('  507f191e810c19729de860ea:', validator.isMongoId('507f191e810c19729de860ea')); // true
console.log('  invalid:', validator.isMongoId('invalid')); // false

console.log('\n🌐 IP Address Validation:');
console.log('  192.168.1.1:', validator.isIPAddress('192.168.1.1')); // true
console.log('  999.999.999.999:', validator.isIPAddress('999.999.999.999')); // false

console.log('\n📝 Slug Validation:');
console.log('  hello-world:', validator.isSlug('hello-world')); // true
console.log('  Hello World:', validator.isSlug('Hello World')); // false

console.log('\n✅ Validator tests complete!');