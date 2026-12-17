import { defineConfig } from 'vite';
import JavaScriptObfuscator from 'javascript-obfuscator';

function obfuscateProductionChunks() {
  return {
    name: 'obfuscate-production-chunks',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const output of Object.values(bundle)) {
        if (output.type !== 'chunk' || !output.fileName.endsWith('.js')) continue;
        const result = JavaScriptObfuscator.obfuscate(output.code, {
          compact: true,
          identifierNamesGenerator: 'hexadecimal',
          renameGlobals: false,
          stringArray: true,
          stringArrayThreshold: 0.65,
          rotateStringArray: true,
          shuffleStringArray: true,
          splitStrings: true,
          splitStringsChunkLength: 8,
          controlFlowFlattening: false,
          deadCodeInjection: false,
          selfDefending: false,
          debugProtection: false,
          disableConsoleOutput: false,
          transformObjectKeys: false,
          sourceMap: false
        });
        output.code = result.getObfuscatedCode();
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [obfuscateProductionChunks()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'terser',
    cssMinify: true,
    terserOptions: {
      compress: true,
      mangle: true,
      format: { comments: false }
    }
  }
});
