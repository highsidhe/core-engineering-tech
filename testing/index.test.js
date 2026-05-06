const checkPackage = require('../src/index');

test('standard object categorization', () => {
  expect(checkPackage(1, 2, 3, 21)).toBe('SPECIAL');
  expect(checkPackage(1, 2, 1000000, 5)).toBe('SPECIAL');
  expect(checkPackage(1, 2, 1000000, 21)).toBe('REJECTED');
  expect(checkPackage(1, 2, 3, 4)).toBe('STANDARD');
});


test('edge cases', () => {
  // string numeric value
  expect(checkPackage(1, 2, 'three', 4)).toBe('Invalid Type, expected numeric values');
  // boolean
  expect(checkPackage(1, 2, false, 4)).toBe('Invalid Type, expected numeric values');
  // floats
  expect(checkPackage(1.1, 2.2, 3.3, 4.4)).toBe('STANDARD');
  // 0
  expect(checkPackage(0, 2, 3, 4)).toBe('Invalid Type, expected numeric values');
  // negative numbers
  expect(checkPackage(1, -2, 3, 4)).toBe('Invalid Type, expected numeric values');
  // fraction numbers - should be categorized as STANDARD, the fraction should evaluate to .66
  expect(checkPackage(1, 2/3, 3, 4)).toBe('STANDARD');
});

