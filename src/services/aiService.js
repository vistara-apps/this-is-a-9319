import OpenAI from 'openai'

// Note: In a production environment, this should be handled by your backend
// This is for demonstration purposes only
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// FalAI API configuration
const FALAI_API_KEY = import.meta.env.VITE_FALAI_API_KEY || 'demo-key'
const FALAI_BASE_URL = 'https://fal.run/fal-ai'

// Available LLM models for different purposes
export const LLM_MODELS = {
  SCRIPT_GENERATION: {
    'google/gemini-2.0-flash-001': 'Gemini 2.0 Flash (Fast & Creative)',
    'anthropic/claude-3.5-sonnet:beta': 'Claude 3.5 Sonnet (Premium)',
    'openai/gpt-4o': 'GPT-4o (Balanced)',
    'meta-llama/llama-3.2-90b-vision-instruct': 'Llama 3.2 90B Vision',
    'deepseek/deepseek-chat': 'DeepSeek Chat (Cost-Effective)'
  },
  VIDEO_PROMPTS: {
    'openai/gpt-4o': 'GPT-4o (Best for Visual Descriptions)',
    'anthropic/claude-3.5-sonnet:beta': 'Claude 3.5 Sonnet (Creative)',
    'google/gemini-2.0-flash-001': 'Gemini 2.0 Flash (Fast)',
    'meta-llama/llama-3.2-90b-vision-instruct': 'Llama Vision (Visual Understanding)'
  }
}

// Video generation providers
export const VIDEO_PROVIDERS = {
  FALAI: {
    'fal-ai/luma-dream-machine': 'Luma Dream Machine (High Quality)',
    'fal-ai/runway-gen3': 'Runway Gen-3 (Professional)',
    'fal-ai/stable-video-diffusion': 'Stable Video Diffusion (Open Source)',
    'fal-ai/animate-diff': 'AnimateDiff (Animation Style)'
  },
  RUNWAY: {
    'runway/gen3-alpha': 'Gen-3 Alpha (Latest)',
    'runway/gen2': 'Gen-2 (Stable)'
  }
}

export const generateScript = async (prompt, style, selectedModel = "google/gemini-2.0-flash-001") => {
  try {
    // In demo mode, return a sample script
    if (!import.meta.env.VITE_OPENAI_API_KEY && !import.meta.env.VITE_OPENROUTER_API_KEY) {
      return generateDemoScript(prompt, style)
    }

    const completion = await openai.chat.completions.create({
      model: selectedModel,
      messages: [
        {
          role: "system",
          content: `You are a creative scriptwriter for short-form videos. Generate engaging, concise scripts that are 30-60 seconds when spoken. Focus on hooks, clear narrative flow, and visual storytelling. Style: ${style}. 

Guidelines:
- Start with a strong hook in the first 3 seconds
- Include clear scene directions and visual cues
- Write for ${style} visual style
- Keep dialogue natural and engaging
- End with a memorable conclusion or call-to-action
- Format with scene descriptions in brackets [SCENE] and dialogue clearly marked`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 800,
      temperature: 0.8,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error generating script:', error)
    return generateDemoScript(prompt, style)
  }
}

// Enhanced video prompt generation for video APIs
export const generateVideoPrompts = async (script, style, selectedModel = "openai/gpt-4o") => {
  try {
    if (!import.meta.env.VITE_OPENAI_API_KEY && !import.meta.env.VITE_OPENROUTER_API_KEY) {
      return generateDemoVideoPrompts(script, style)
    }

    const completion = await openai.chat.completions.create({
      model: selectedModel,
      messages: [
        {
          role: "system",
          content: `You are an expert at creating detailed video generation prompts. Convert the provided script into 4-6 specific video generation prompts that capture the visual essence of each scene.

Guidelines:
- Each prompt should be 1-2 sentences describing the visual scene
- Include camera angles, lighting, and composition details
- Match the ${style} visual style
- Be specific about character actions and expressions
- Include environmental details and mood
- Format as a JSON array of objects with: {"scene": number, "prompt": "detailed prompt", "duration": seconds}
- Total duration should be 30-60 seconds`
        },
        {
          role: "user",
          content: `Script to convert: ${script}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    })

    const response = completion.choices[0].message.content
    try {
      return JSON.parse(response)
    } catch {
      // Fallback if JSON parsing fails
      return generateDemoVideoPrompts(script, style)
    }
  } catch (error) {
    console.error('Error generating video prompts:', error)
    return generateDemoVideoPrompts(script, style)
  }
}

// Main video generation function
export const generateVideo = async (videoPrompts, provider = 'fal-ai/luma-dream-machine', options = {}) => {
  try {
    if (!import.meta.env.VITE_FALAI_API_KEY) {
      return generateDemoVideo(videoPrompts, provider)
    }

    const results = []
    
    for (const promptData of videoPrompts) {
      try {
        const videoResult = await generateSingleVideo(promptData.prompt, provider, {
          ...options,
          duration: promptData.duration || 5
        })
        
        results.push({
          ...promptData,
          videoUrl: videoResult.videoUrl,
          status: 'completed',
          generatedAt: new Date().toISOString()
        })
      } catch (error) {
        console.error(`Error generating video for scene ${promptData.scene}:`, error)
        results.push({
          ...promptData,
          videoUrl: null,
          status: 'failed',
          error: error.message,
          generatedAt: new Date().toISOString()
        })
      }
    }

    return results
  } catch (error) {
    console.error('Error in video generation pipeline:', error)
    return generateDemoVideo(videoPrompts, provider)
  }
}

// Single video generation helper
const generateSingleVideo = async (prompt, provider, options = {}) => {
  const requestBody = {
    prompt: prompt,
    ...options
  }

  // Add provider-specific parameters
  if (provider.includes('luma-dream-machine')) {
    requestBody.aspect_ratio = options.aspect_ratio || '16:9'
    requestBody.loop = options.loop || false
  } else if (provider.includes('runway')) {
    requestBody.model = 'gen3'
    requestBody.duration = Math.min(options.duration || 5, 10) // Max 10s for Runway
  } else if (provider.includes('stable-video')) {
    requestBody.frames_per_second = options.fps || 8
    requestBody.motion_bucket_id = options.motion_strength || 127
  }

  const response = await fetch(`${FALAI_BASE_URL}/${provider}`, {
    method: 'POST',
    headers: {
      'Authorization': `Key ${FALAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody)
  })

  if (!response.ok) {
    throw new Error(`Video generation failed: ${response.statusText}`)
  }

  const result = await response.json()
  
  // Poll for completion if needed
  if (result.status === 'IN_QUEUE' || result.status === 'IN_PROGRESS') {
    return await pollVideoStatus(result.request_id, provider)
  }

  return {
    videoUrl: result.video?.url || result.data?.url,
    thumbnailUrl: result.thumbnail?.url,
    duration: result.duration,
    status: result.status
  }
}

// Poll video generation status
const pollVideoStatus = async (requestId, provider, maxAttempts = 30) => {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 2000)) // Wait 2 seconds

    const response = await fetch(`${FALAI_BASE_URL}/${provider}/requests/${requestId}`, {
      headers: {
        'Authorization': `Key ${FALAI_API_KEY}`,
      }
    })

    const result = await response.json()
    
    if (result.status === 'COMPLETED') {
      return {
        videoUrl: result.video?.url || result.data?.url,
        thumbnailUrl: result.thumbnail?.url,
        duration: result.duration,
        status: result.status
      }
    } else if (result.status === 'FAILED') {
      throw new Error(`Video generation failed: ${result.error}`)
    }
  }
  
  throw new Error('Video generation timed out')
}

export const generateStoryboard = async (script, style, characters = {}, scenes = {}) => {
  try {
    // In demo mode, return sample storyboard data
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
      return generateDemoStoryboard(script, style)
    }

    // Split script into scenes/panels (simplified approach)
    const sentences = script.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const panels = []

    for (let i = 0; i < Math.min(sentences.length, 4); i++) {
      const sentence = sentences[i].trim()
      const promptText = buildImagePrompt(sentence, style, characters, scenes)
      
      // Note: In production, you would call DALL-E or another image generation API
      panels.push({
        panelId: `panel-${i}`,
        panelIndex: i,
        promptText: promptText,
        generatedImageUrl: null, // Would be populated by actual API call
        characterState: characters,
        sceneState: scenes
      })
    }

    return panels
  } catch (error) {
    console.error('Error generating storyboard:', error)
    return generateDemoStoryboard(script, style)
  }
}

const buildImagePrompt = (text, style, characters, scenes) => {
  let prompt = `${style} style illustration: ${text}`
  
  if (characters.protagonist) {
    prompt += `, featuring ${characters.protagonist}`
  }
  
  if (scenes.scene1) {
    prompt += `, set in ${scenes.scene1}`
  }
  
  prompt += `, cinematic composition, high quality`
  
  return prompt
}

const generateDemoScript = (prompt, style) => {
  const demoScripts = {
    anime: `*Scene opens with our young hero standing at the edge of a magical forest*

NARRATOR: "Every legend begins with a single step into the unknown."

*Hero takes a deep breath and steps forward, wind rustling through ancient trees*

HERO: "Today, I choose courage over comfort."

*Magical symbols begin glowing on nearby trees as the hero's eyes widen with wonder*

NARRATOR: "And sometimes... the unknown chooses you back."

*Hero reaches out to touch a glowing symbol as the screen fills with light*`,

    pixar: `*Wide shot of a cozy bedroom where toys come alive as the door closes*

TOY 1: "Coast is clear! Operation Birthday Surprise is a go!"

*Toys scramble into action, building an elaborate birthday setup*

TOY 2: "Wait... did anyone remember the cake?"

*Everyone freezes. A small toy raises its hand sheepishly*

SMALL TOY: "I... may have eaten it for research purposes."

*All toys turn to stare. A beat of silence, then everyone bursts into laughter*

TOY 1: "Guess we're making pancakes instead!"`,

    cinematic: `*Close-up of weathered hands gripping a steering wheel as rain pounds the windshield*

DETECTIVE (V.O.): "Twenty years on the force teaches you one thing..."

*Cut to: Rearview mirror showing pursuing headlights getting closer*

DETECTIVE (V.O.): "...sometimes the case finds you."

*Quick montage: Evidence photos, a mysterious letter, a phone ringing in an empty office*

*Back to car: Detective's eyes in the mirror, determined and tired*

DETECTIVE: "Not tonight."

*Accelerates into the storm*`
  }

  return demoScripts[style] || demoScripts.anime
}

const generateDemoStoryboard = (script, style) => {
  // Generate 4 demo panels based on script length
  const panelCount = Math.min(4, Math.max(2, Math.ceil(script.length / 100)))
  const panels = []

  for (let i = 0; i < panelCount; i++) {
    panels.push({
      panelId: `demo-panel-${i}`,
      panelIndex: i,
      promptText: `${style} style: Scene ${i + 1} from the script`,
      generatedImageUrl: null, // In a real app, this would be the generated image URL
      characterState: {},
      sceneState: {}
    })
  }

  return panels
}

// Demo functions for development/testing
const generateDemoVideoPrompts = (script, style) => {
  return [
    {
      scene: 1,
      prompt: `${style} style opening scene: A mysterious figure stands at the edge of an ancient forest, golden sunlight filtering through tall trees, cinematic wide shot`,
      duration: 8
    },
    {
      scene: 2,
      prompt: `${style} style close-up: Character's eyes widen with wonder as magical symbols begin glowing on nearby tree bark, warm lighting, shallow depth of field`,
      duration: 6
    },
    {
      scene: 3,
      prompt: `${style} style action sequence: Character reaches out to touch the glowing symbols, magical energy swirls around their hand, dynamic camera movement`,
      duration: 8
    },
    {
      scene: 4,
      prompt: `${style} style finale: Bright magical light engulfs the scene as the character steps into their destiny, epic wide shot, dramatic lighting`,
      duration: 8
    }
  ]
}

const generateDemoVideo = (videoPrompts, provider) => {
  return videoPrompts.map(prompt => ({
    ...prompt,
    videoUrl: null, // In demo mode, no actual video is generated
    thumbnailUrl: null,
    status: 'demo',
    generatedAt: new Date().toISOString(),
    demoNote: `This would generate a video using ${provider} with the prompt: "${prompt.prompt}"`
  }))
}