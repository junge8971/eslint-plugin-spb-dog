/**
 * @fileoverview disallow pixel units inside object literals
 * @author Timofej Ishchenko
 */
'use strict';

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

/** @type {import('eslint').Rule.RuleModule} */
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'disallow pixel units inside object literals',
            recommended: false,
            url: null,
        },
        fixable: 'code',
        schema: [],
        messages: {
            noPx: 'Avoid using pixel units inside objects. Consider using relative units like rem or % or someFunction().',
        },
    },

    create(context) {
        const sourceCode = context.getSourceCode();
        const PX_REGEX = /\b\d+px\b/;
        const PX_GLOBAL_REGEX = /(\d+)px\b/g;

        //------------------------------------------------------------------
        // Helpers
        //------------------------------------------------------------------

        const replacePxText = (node) => {
            const original = sourceCode.getText(node);
            const updated = original.replace(PX_GLOBAL_REGEX, 'someFunction($1)');
            return { original, updated };
        };

        const containsPx = (node) => {
            if (!node) {
                return false;
            }

            if (node.type === 'Literal' && typeof node.value === 'string') {
                return PX_REGEX.test(node.value);
            }

            if (node.type === 'TemplateLiteral') {
                return node.quasis.some((quasi) =>
                    PX_REGEX.test(quasi.value.cooked || '')
                );
            }

            if (node.type === 'ArrayExpression') {
                return node.elements.some((element) => containsPx(element));
            }

            return false;
        };

        //------------------------------------------------------------------
        // Public
        //------------------------------------------------------------------

        return {
            Property(node) {
                if (containsPx(node.value)) {
                    context.report({
                        node: node.value,
                        messageId: 'noPx',
                        fix(fixer) {
                            const { original, updated } = replacePxText(node.value);
                            if (original === updated) {
                                return null;
                            }
                            return fixer.replaceText(node.value, updated);
                        },
                    });
                }
            },
        };
    },
};
