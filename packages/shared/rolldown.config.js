import { defineConfig } from 'rolldown'
import { replacePlugin } from 'rolldown/plugins'

export default defineConfig({
  input: 'src/index.ts',
  output: {
    file: 'dist/shared.esm-bundler.js',
    format: 'esm',
  },
  plugins: [
    replacePlugin(
      {
        __DEV__: '!!(process.env.NODE_ENV !== "production")',
      },
      { preventAssignment: true },
    ),
  ],
})
