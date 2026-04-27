const truncate = require('./truncate');

// --- Happy-path baseline ---
test('returns full string when within limit', () => {
  expect(truncate('hello', 10)).toBe('hello');
});

test('truncates string exactly to maxLength', () => {
  expect(truncate('hello world', 5)).toBe('hello');
});

test('returns string unchanged when length equals maxLength', () => {
  expect(truncate('hello', 5)).toBe('hello');
});

// --- Edge cases that expose the bugs ---

// Bug 1: null / undefined str crashes with TypeError
test('handles null string gracefully', () => {
  // Expected: return '' or throw a meaningful error — NOT a raw TypeError
  expect(() => truncate(null, 5)).not.toThrow(TypeError);
});

test('handles undefined string gracefully', () => {
  expect(() => truncate(undefined, 5)).not.toThrow(TypeError);
});

// Bug 2: zero maxLength should return empty string
test('returns empty string when maxLength is 0', () => {
  expect(truncate('hello', 0)).toBe('');
});

// Bug 2: negative maxLength should not return trailing characters
test('returns empty string (or throws) for negative maxLength', () => {
  const result = truncate('hello', -1);
  // str.slice(0, -1) returns 'hell' — wrong; should be '' or an error
  expect(result).toBe('');
});

// Bug 3: string maxLength should be coerced or rejected, not silently misused
test('handles string maxLength "5" correctly', () => {
  // JS: 'hello'.length (5) <= '5' evaluates oddly via coercion
  const result = truncate('hello', '5');
  expect(typeof result).toBe('string');
  expect(result.length).toBeLessThanOrEqual(5);
});

// Additional robustness
test('handles empty string input', () => {
  expect(truncate('', 5)).toBe('');
});

test('handles non-string type for str (number)', () => {
  expect(() => truncate(42, 3)).not.toThrow(TypeError);
});
