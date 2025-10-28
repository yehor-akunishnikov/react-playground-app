import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import {defineConfig, globalIgnores} from 'eslint/config';
import prettier from 'eslint-plugin-prettier';
import simpleSort from 'eslint-plugin-simple-import-sort';
import importPlugin from 'eslint-plugin-import';

export default defineConfig([
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            globalIgnores(['dist']),
            js.configs.recommended,
            tseslint.configs.recommendedTypeChecked,
            reactHooks.configs['recommended-latest'],
            reactRefresh.configs.vite,
            importPlugin.flatConfigs.recommended,
        ],
        plugins: {
            prettier,
            "simple-import-sort": simpleSort,
        },
        rules: {
            "prettier/prettier": "error",
            "simple-import-sort/imports": [
                "error",
                {
                    "groups": [
                        // React and other packages
                        ["^react$", "^@?\\w"],
                        // Absolute imports and other non-relative imports (including parent-level relative imports)
                        ["^@/", "^"],
                        // Relative imports from the current directory
                        ["^\\./"],
                        // Style module imports (e.g., CSS modules)
                        ["^.+\\.(module.css|module.scss)$"],
                        // Media imports, Side effect imports (e.g., global styles)
                        ["^.+\\.(gif|png|svg|jpg)$", "^\\u0000"],
                    ]
                }
            ],
            "simple-import-sort/exports": "error",
            "import/first": "error",
            "import/newline-after-import": "error",
            "import/no-duplicates": "error",
            "import/no-unresolved": "off",
        },
        languageOptions: {
            parserOptions: {
                project: ['./tsconfig.node.json', './tsconfig.app.json'],
                tsconfigRootDir: import.meta.dirname,
                projectService: true,
            },
            ecmaVersion: 2020,
            globals: globals.browser,
        },
    }
]);
