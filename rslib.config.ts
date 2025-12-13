import { defineConfig } from '@rslib/core';

export default defineConfig({
  lib: [
    {
      format: 'esm',
      syntax: 'es2015',
      dts: true,
      bundle: false,
    },
  ],
  output: {
    target: 'web',
  },
});