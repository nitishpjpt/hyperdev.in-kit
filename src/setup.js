const fs = require('fs');
const path = require('path');

// Create directory structure
const directories = [
  'src',
  'src/response',
  'src/logger',
  'src/validator',
  'src/helpers',
  'src/env',
  'src/asyncHandler',
  'src/types',
  'src/constants',
  'src/utils',
  'tests',
  'tests/response',
  'tests/logger',
  'tests/validator',
  'tests/helpers',
  'tests/env',
  'tests/asyncHandler',
  'examples',
  'docs',
];

console.log('📁 Creating directory structure...');
directories.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`  Created: ${dir}`);
  }
});

// Create minimal src/index.ts
const indexContent = `/**
 * @hyperdev/kit - Production-ready Node.js toolkit for Express applications
 * @module @hyperdev/kit
 * 
 * @example
 * \`\`\`ts
 * import { response, logger, validator } from '@hyperdev/kit';
 * \`\`\`
 */

// Placeholder exports - will be implemented in next steps
export const version = '1.0.0';
`;

fs.writeFileSync(path.join(__dirname, 'src/index.ts'), indexContent);
console.log('✅ Created: src/index.ts');

// Create tsup.config.ts
const tsupConfig = `import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: process.env.NODE_ENV === 'production',
  treeshake: true,
  external: ['express', 'chalk', 'dotenv'],
  platform: 'node',
  target: 'node18',
  shims: true,
  tsconfig: './tsconfig.json',
  outDir: './dist',
});
`;

fs.writeFileSync(path.join(__dirname, 'tsup.config.ts'), tsupConfig);
console.log('✅ Created: tsup.config.ts');

// Create tsconfig.json
const tsconfig = {
  compilerOptions: {
    target: "ES2020",
    module: "ESNext",
    lib: ["ES2020"],
    declaration: true,
    declarationMap: true,
    sourceMap: true,
    outDir: "./dist",
    rootDir: "./src",
    removeComments: false,
    importHelpers: false,
    isolatedModules: true,
    strict: true,
    noImplicitAny: true,
    strictNullChecks: true,
    strictFunctionTypes: true,
    strictBindCallApply: true,
    strictPropertyInitialization: true,
    noImplicitThis: true,
    alwaysStrict: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    noImplicitReturns: true,
    noFallthroughCasesInSwitch: true,
    noUncheckedIndexedAccess: true,
    noPropertyAccessFromIndexSignature: true,
    moduleResolution: "bundler",
    allowSyntheticDefaultImports: true,
    esModuleInterop: true,
    resolveJsonModule: true,
    skipLibCheck: true,
    forceConsistentCasingInFileNames: true,
    allowJs: false,
    pretty: true,
    preserveConstEnums: true,
    types: ["node", "vitest/globals"]
  },
  include: ["src/**/*.ts", "tests/**/*.ts"],
  exclude: ["node_modules", "dist", "coverage", "*.config.ts"]
};

fs.writeFileSync(path.join(__dirname, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2));
console.log('✅ Created: tsconfig.json');

// Create vitest.config.ts
const vitestConfig = `import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        '**/node_modules/**',
        '**/dist/**',
        '**/*.config.ts',
        '**/types/**',
        '**/index.ts',
      ],
    },
    include: ['tests/**/*.test.ts'],
    testTimeout: 10000,
    hookTimeout: 10000,
  },
});
`;

fs.writeFileSync(path.join(__dirname, 'vitest.config.ts'), vitestConfig);
console.log('✅ Created: vitest.config.ts');

console.log('\n🎉 Setup complete!');
console.log('\n📝 Next steps:');
console.log('  1. Run: npm install');
console.log('  2. Run: npm run build');
console.log('  3. Run: npm test');
console.log('\n🚀 Ready to start building @hyperdev/kit!');