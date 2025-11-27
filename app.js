/**
 * Simple Node.js Service
 * 
 * This is a minimal Node.js service example for CI/CD demonstration
 */

function greet(name = 'World') {
  return `Hello, ${name}!`;
}

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

// Health check endpoint simulation
if (require.main === module) {
  console.log('Node.js Service is running');
  console.log('Version: 1.0.0');
  console.log('Health: OK');
}

module.exports = {
  greet,
  add,
  multiply
};

