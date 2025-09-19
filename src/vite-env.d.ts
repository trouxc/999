// This file provides type definitions for environment variables to TypeScript.
// It prevents errors when using `process.env` in the client-side code.

// Fix: Replaced `declare var process` with a namespace augmentation for `NodeJS.ProcessEnv` to prevent a variable redeclaration error.
declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
  }
}
