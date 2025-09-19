import { vi } from 'vitest'

// Mock environment variables
vi.mock('import.meta', () => ({
  env: {
    VITE_OPENAI_API_KEY: undefined,
    VITE_OPENROUTER_API_KEY: undefined,
    VITE_FALAI_API_KEY: undefined,
  }
}))

// Mock global fetch if needed
global.fetch = vi.fn()

// Clean up after each test
afterEach(() => {
  vi.clearAllMocks()
})