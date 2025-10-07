# eslint-plugin-spb-dog-test

Plugin for standardizing code within a company

## Installation

You'll first need to install [ESLint](https://eslint.org/):

```sh
npm i eslint --save-dev
```

Next, install `eslint-plugin-spb-dog-test`:

```sh
npm install eslint-plugin-spb-dog-test --save-dev
```

## Usage

In your [configuration file](https://eslint.org/docs/latest/use/configure/configuration-files#configuration-file), import the plugin `eslint-plugin-spb-dog-test` and add `spb-dog` to the `plugins` key:

```js
import { defineConfig } from "eslint/config";
import spb-dog from "eslint-plugin-spb-dog-test";

export default defineConfig([
    {
        plugins: {
            spb-dog
        }
    }
]);
```


Then configure the rules you want to use under the `rules` key.

```js
import { defineConfig } from "eslint/config";
import spb-dog from "eslint-plugin-spb-dog-test";

export default defineConfig([
    {
        plugins: {
            spb-dog
        },
        rules: {
            "spb-dog/rule-name": "warn"
        }
    }
]);
```



## Configurations

<!-- begin auto-generated configs list -->
TODO: Run eslint-doc-generator to generate the configs list (or delete this section if no configs are offered).
<!-- end auto-generated configs list -->



## Rules

<!-- begin auto-generated rules list -->

🔧 Automatically fixable by the [`--fix` CLI option](https://eslint.org/docs/user-guide/command-line-interface#--fix).

| Name                                                         | Description                                 | 🔧 |
| :----------------------------------------------------------- | :------------------------------------------ | :- |
| [prefer-relative-units](docs/rules/prefer-relative-units.md) | disallow pixel units inside object literals | 🔧 |

<!-- end auto-generated rules list -->
