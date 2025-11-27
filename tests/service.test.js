const { greet, add, multiply } = require('../app');

describe('Service', () => {
  describe('greet', () => {
    it('should greet with default name', () => {
      expect(greet()).toBe('Hello, World!');
    });

    it('should greet with custom name', () => {
      expect(greet('Node')).toBe('Hello, Node!');
    });
  });

  describe('add', () => {
    it('should add two numbers', () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-1, 1)).toBe(0);
      expect(add(50, 50)).toBe(100);
    });
  });

  describe('multiply', () => {
    it('should multiply two numbers', () => {
      expect(multiply(2, 3)).toBe(6);
      expect(multiply(0, 5)).toBe(0);
      expect(multiply(5, 5)).toBe(25);
    });
  });
});

