import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Feature-Sliced Design: cada capa importa solo de las que están debajo.
const capas = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];
const conSlices = ['pages', 'widgets', 'features', 'entities'];

export default tseslint.config(
  {
    ignores: ['**/dist', '**/coverage', '**/playwright-report', '**/test-results', 'web-anterior'],
  },
  js.configs.recommended,
  tseslint.configs.strict,
  { languageOptions: { globals: globals.node } },
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { project: 'apps/web/tsconfig.json' } },
      'boundaries/elements': capas.map((capa) => ({
        type: capa,
        pattern: `apps/web/src/${capa}${conSlices.includes(capa) ? '/*' : ''}`,
      })),
    },
    rules: {
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: capas.flatMap((capa, i) =>
            capas.slice(i + 1).map((destino) => ({
              from: { element: { type: capa } },
              allow: {
                to: {
                  element: {
                    type: destino,
                    // Los slices se usan solo por su index.ts público.
                    ...(conSlices.includes(destino) && { fileInternalPath: 'index.ts' }),
                  },
                },
              },
            })),
          ),
        },
      ],
    },
  },
);
