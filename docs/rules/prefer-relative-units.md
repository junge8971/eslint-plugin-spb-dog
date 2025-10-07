# Disallow pixel units inside object literals (`spb-dog/prefer-relative-units`)

🔧 This rule is automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/latest/user-guide/command-line-interface#--fix).

<!-- end auto-generated rule header -->

Please describe the origin of the rule here.

## Rule Details

This rule aims to...

Examples of **incorrect** code for this rule:

```js

const styles = { width: '10px' }
const styles = { width: ['10px', '2rem'] }s

```

Examples of **correct** code for this rule:

```js

const styles = { width: '2rem', height: '100%' };
const theme = { padding: `1.5rem` };
const styles = { padding: [`1.5rem`] };
const styles = { width: ['2rem', '100%'] };
```

## When Not To Use It

Give a short description of when it would be appropriate to turn off this rule.

## Further Reading

If there are other links that describe the issue this rule addresses, please include them here in a bulleted list.
