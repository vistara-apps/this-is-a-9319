import { describe, it, expect, vi, beforeEach } from 'vitest'
import { 
  generateScript, 
  generateVideoPrompts, 
  generateVideo,
  LLM_MODELS,
  VIDEO_PROVIDERS 
} from '../aiService'

// Mock OpenAI
vi.mock('openai', () => ({
  default: vi.fn().mockImplementation(() => ({
    chat: {
      completions: {
        create: vi.fn().mockResolvedValue({
          choices: [{ message: { content: 'Mock generated script' } }]
        })
      }
    }
  }))
}))

// Mock fetch for video generation
global.fetch = vi.fn()

describe('Enhanced AI Service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Reset environment variables
    import.meta.env.VITE_OPENAI_API_KEY = undefined
    import.meta.env.VITE_OPENROUTER_API_KEY = undefined
    import.meta.env.VITE_FALAI_API_KEY = undefined
  })

  describe('generateScript', () => {
    it('should generate a script with default model', async () => {
      import.meta.env.VITE_OPENROUTER_API_KEY = 'test-key'
      
      const result = await generateScript('Test prompt', 'anime')
      
      expect(result).toBe('Mock generated script')
    })

    it('should use demo mode when no API key is provided', async () => {
      const result = await generateScript('Test prompt', 'anime')
      
      expect(result).toContain('*Scene opens')
      expect(typeof result).toBe('string')
    })

    it('should accept custom model parameter', async () => {
      import.meta.env.VITE_OPENROUTER_API_KEY = 'test-key'
      
      await generateScript('Test prompt', 'anime', 'anthropic/claude-3.5-sonnet:beta')
      
      // Verify the mock was called (OpenAI constructor should be called)
      expect(result).toBe('Mock generated script')
    })
  })

  describe('generateVideoPrompts', () => {
    it('should generate video prompts from script', async () => {
      import.meta.env.VITE_OPENROUTER_API_KEY = 'test-key'
      
      // Mock JSON response
      const mockOpenAI = await import('openai')
      mockOpenAI.default.prototype.chat.completions.create.mockResolvedValue({
        choices: [{ 
          message: { 
            content: JSON.stringify([
              { scene: 1, prompt: 'Test scene 1', duration: 5 },
              { scene: 2, prompt: 'Test scene 2', duration: 8 }
            ])
          } 
        }]
      })
      
      const result = await generateVideoPrompts('Test script', 'anime')
      
      expect(Array.isArray(result)).toBe(true)
      expect(result[0]).toHaveProperty('scene')
      expect(result[0]).toHaveProperty('prompt')
      expect(result[0]).toHaveProperty('duration')
    })

    it('should return demo prompts when no API key', async () => {
      const result = await generateVideoPrompts('Test script', 'anime')
      
      expect(Array.isArray(result)).toBe(true)
      expect(result.length).toBe(4)
      expect(result[0].prompt).toContain('anime style')
    })
  })

  describe('generateVideo', () => {
    it('should generate videos for multiple prompts', async () => {
      import.meta.env.VITE_FALAI_API_KEY = 'test-key'
      
      const mockPrompts = [
        { scene: 1, prompt: 'Test prompt 1', duration: 5 },
        { scene: 2, prompt: 'Test prompt 2', duration: 8 }
      ]

      // Mock successful video generation
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({
          status: 'COMPLETED',
          video: { url: 'https://example.com/video1.mp4' },
          duration: 5
        })
      })
      
      const result = await generateVideo(mockPrompts)
      
      expect(Array.isArray(result)).toBe(true)
      expect(result).toHaveLength(2)
      expect(result[0]).toHaveProperty('videoUrl')
      expect(result[0]).toHaveProperty('status')
    })

    it('should return demo videos when no API key', async () => {
      const mockPrompts = [
        { scene: 1, prompt: 'Test prompt 1', duration: 5 }
      ]
      
      const result = await generateVideo(mockPrompts)
      
      expect(result[0].status).toBe('demo')
      expect(result[0]).toHaveProperty('demoNote')
    })

    it('should handle video generation errors gracefully', async () => {
      import.meta.env.VITE_FALAI_API_KEY = 'test-key'
      
      const mockPrompts = [
        { scene: 1, prompt: 'Test prompt 1', duration: 5 }
      ]

      // Mock failed video generation
      fetch.mockResolvedValue({
        ok: false,
        statusText: 'API Error'
      })
      
      const result = await generateVideo(mockPrompts)
      
      expect(result[0].status).toBe('failed')
      expect(result[0]).toHaveProperty('error')
    })
  })

  describe('Model and Provider Constants', () => {
    it('should export LLM_MODELS with correct structure', () => {
      expect(LLM_MODELS).toHaveProperty('SCRIPT_GENERATION')
      expect(LLM_MODELS).toHaveProperty('VIDEO_PROMPTS')
      
      expect(typeof LLM_MODELS.SCRIPT_GENERATION['google/gemini-2.0-flash-001']).toBe('string')
      expect(typeof LLM_MODELS.VIDEO_PROMPTS['openai/gpt-4o']).toBe('string')
    })

    it('should export VIDEO_PROVIDERS with correct structure', () => {
      expect(VIDEO_PROVIDERS).toHaveProperty('FALAI')
      expect(VIDEO_PROVIDERS).toHaveProperty('RUNWAY')
      
      expect(typeof VIDEO_PROVIDERS.FALAI['fal-ai/luma-dream-machine']).toBe('string')
      expect(typeof VIDEO_PROVIDERS.RUNWAY['runway/gen3-alpha']).toBe('string')
    })
  })
})