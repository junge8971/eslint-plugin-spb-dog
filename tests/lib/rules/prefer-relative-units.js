/**
 * @fileoverview disallow pixel units inside object literals
 * @author Timofej Ishchenko
 */
'use strict';

//------------------------------------------------------------------------------
// Requirements
//------------------------------------------------------------------------------

const rule = require('../../../lib/rules/prefer-relative-units'),
    RuleTester = require('eslint').RuleTester;

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester();
ruleTester.run('prefer-relative-units', rule, {
    valid: [
        "const styles = { width: '2rem', height: '100%' };",
        'const theme = { padding: `1.5rem` };',
        'const styles = { padding: [`1.5rem`] };',
        'const styles = { width: UNKNOWN };',
        "const styles = { sizes: ['2rem', '100%'] };",
    ],

    invalid: [
        {
            code: "const styles = { width: '10px' };",
            output: "const styles = { width: 'someFunction(10)' };",
            errors: [{ messageId: 'noPx' }],
        },
        {
            code: 'const styles = { padding: `12px` };',
            output: 'const styles = { padding: `someFunction(12)` };',
            errors: [{ messageId: 'noPx' }],
        },
        {
            code: "const styles = { sizes: ['10px', '2rem'] };",
            output: "const styles = { sizes: ['someFunction(10)', '2rem'] };",
            errors: [{ messageId: 'noPx' }],
        },
    ],
});
