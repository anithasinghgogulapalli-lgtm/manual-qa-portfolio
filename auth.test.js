const test = require('node:test');
const assert = require('node:assert/strict');
const { signIn, messages } = require('../src/auth.js');
const cases = require('./cases.json');

for (const entry of cases) {
  test(`${entry.id}: ${entry.scenario}`, () => {
    assert.equal(signIn(entry.email, entry.password), entry.expected);
    assert.ok(messages[entry.expected], 'Expected a user-facing message');
  });
}
