// pushtest.js - simple push test
console.log('pushtest.js: push test successful');

module.exports = function greet(name = 'world') {
  return `hello ${name}`;
};
