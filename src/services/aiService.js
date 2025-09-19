import OpenAI from 'openai'

// Note: In a production environment, this should be handled by your backend
// This is for demonstration purposes only
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateScript = async (prompt, style) => {
  try {
    // In demo mode, return a sample script
    if (!import.meta.env.VITE_OPENAI_API_KEY) {
      return generateDemoScript(prompt, style)
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are a creative scriptwriter for short-form videos. Generate engaging, concise scripts that are 30-60 seconds when spoken. Focus on hooks, clear narrative flow, and visual storytelling. Style: ${style}`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.8,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error generating script:', error)
    return generateDemoScript(prompt, style)
  }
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