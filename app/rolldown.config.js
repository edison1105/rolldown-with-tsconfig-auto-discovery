import { defineConfig } from 'rolldown'
import { replacePlugin } from 'rolldown/plugins'

export default defineConfig({
  input: 'src/index.ts',
  output: {
    file: 'dist/out.js',
    format: 'esm',
    minify: 'dce-only',
  },
  // tsconfig:false,
  plugins: [
    replacePlugin(
      {
        'process.env.NODE_ENV': '"production"',
      },
      { preventAssignment: true },
    ),
  ],
  treeshake: {
    moduleSideEffects: false,
  },
})
