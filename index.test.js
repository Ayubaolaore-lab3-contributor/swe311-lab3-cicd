const { validateStudent } = require('./index');

test('valid student details should return true', () => {
  expect(validateStudent('Olaore', '2026/12345')).toBe(true);
});

test('empty student details should return false', () => {
  expect(validateStudent('', '')).toBe(false);
});