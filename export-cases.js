const fs = require('node:fs');
const path = require('node:path');
const { signIn, messages } = require('../src/auth.js');
const cases = require('./cases.json');
const quote = value => '"' + String(value).replaceAll('"', '""') + '"';
const rows = [
  ['ID', 'Scenario', 'Precondition', 'Email input', 'Password input', 'Steps', 'Expected message', 'Logic result', 'UI execution']
];
for (const item of cases) {
  const actual = signIn(item.email, item.password);
  rows.push([
    item.id, item.scenario, 'Open local login demo', item.email, item.password,
    'Enter email and password; select Sign in; inspect the message',
    messages[item.expected], actual === item.expected ? 'PASS' : 'FAIL', 'Not run'
  ]);
}
fs.writeFileSync(path.join(__dirname, '..', 'test-cases.csv'), rows.map(row => row.map(quote).join(',')).join('\r\n') + '\r\n');
