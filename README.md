# SceneScribe AI - Enhanced Video Generation Platform

SceneScribe AI is a comprehensive platform for creating video content using AI-powered script generation, storyboarding, and video generation capabilities. This enhanced version integrates multiple LLM providers and modern video generation APIs.

## 🚀 New Features

### Enhanced LLM Integration
- **Multiple AI Models**: Support for various LLM providers through OpenRouter
- **Model Selection**: Choose from different models optimized for specific tasks
- **Flexible API Support**: OpenRouter, OpenAI, and other compatible providers

### Advanced Video Generation
- **Multiple Providers**: FalAI (Luma Dream Machine, Runway Gen-3, Stable Video Diffusion)
- **Customizable Settings**: Aspect ratio, frame rate, motion strength, and more
- **Scene-based Generation**: Convert scripts into multiple video scenes
- **Real-time Status Tracking**: Monitor video generation progress

### Improved User Experience
- **Tabbed Interface**: Organized workflow with Script, Storyboard, and Video tabs
- **Model Selector Component**: Visual AI model selection with capability indicators
- **Project Status Dashboard**: Track completion of each project phase
- **Enhanced Export Options**: Download scripts, storyboards, and generated videos

## 🛠️ Setup Instructions

### 1. Environment Configuration

Copy the environment template and add your API keys:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:

```env
# OpenRouter API (Primary - recommended)
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here

# FalAI API (For video generation)
VITE_FALAI_API_KEY=your_falai_api_key_here

# Optional: Direct OpenAI API
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Get API Keys

#### OpenRouter (Recommended)
1. Visit [OpenRouter](https://openrouter.ai/keys)
2. Create an account and generate an API key
3. Add credits to your account for model usage

#### FalAI
1. Visit [FalAI Dashboard](https://fal.ai/dashboard)
2. Create an account and generate an API key
3. Add credits for video generation

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to access the application.

## 🎯 How to Use

### 1. Script Generation
1. Navigate to the **Script** tab
2. Select your preferred AI model from the model selector
3. Enter a creative prompt describing your video concept
4. Click "Generate Script" to create an AI-powered script
5. Edit the generated script as needed

### 2. Storyboard Creation
1. Switch to the **Storyboard** tab
2. With a script ready, click "Generate Storyboard"
3. Review the visual scene descriptions
4. Customize character and scene settings in the sidebar

### 3. Video Generation
1. Go to the **Video Generation** tab
2. **Auto-generate prompts**: Click "Auto-Generate Video Prompts" to convert your script
3. **Manual editing**: Add, edit, or remove video scene prompts
4. **Configure settings**: Choose video provider, aspect ratio, frame rate, etc.
5. **Generate videos**: Click "Generate Videos" to create your video content

### 4. Project Management
- **Save projects**: Use the "Save Project" button to preserve your work
- **Track progress**: Monitor completion status in the Project Status panel
- **Export content**: Download scripts, storyboards, and videos

## 🤖 Supported AI Models

### Script Generation Models
- **Gemini 2.0 Flash**: Fast and creative (Default)
- **Claude 3.5 Sonnet**: Premium quality, highly creative
- **GPT-4o**: Balanced performance and quality
- **Llama 3.2 90B Vision**: Visual understanding capabilities
- **DeepSeek Chat**: Cost-effective option

### Video Generation Models
- **Luma Dream Machine**: High-quality video generation
- **Runway Gen-3**: Professional-grade video creation
- **Stable Video Diffusion**: Open-source video generation
- **AnimateDiff**: Animation-focused video creation

## 📊 Video Generation Options

### Aspect Ratios
- **16:9** - Landscape (YouTube, presentations)
- **9:16** - Portrait (TikTok, Instagram Stories)
- **1:1** - Square (Instagram posts)

### Frame Rates
- **8 FPS** - Slow motion effects
- **12 FPS** - Standard animation
- **24 FPS** - Smooth video (Default)
- **30 FPS** - High-quality video

### Motion Settings
- **Subtle** (50-99) - Minimal movement
- **Moderate** (100-149) - Balanced motion
- **Dynamic** (150-200) - High energy movement

## 🏗️ Architecture

### Frontend Components
```
src/
├── components/
│   ├── ModelSelector.jsx         # AI model selection interface
│   ├── VideoGenerator.jsx        # Video generation controls
│   ├── VideoPromptEditor.jsx     # Scene prompt editing
│   ├── ProjectEditor.jsx         # Main project interface
│   └── ...existing components
├── services/
│   └── aiService.js              # Enhanced AI API integration
└── context/
    └── AppContext.jsx            # Extended project state management
```

### API Integration
- **OpenRouter**: Unified LLM access
- **FalAI**: Video generation services
- **Fetch API**: Direct HTTP requests for video generation
- **OpenAI SDK**: Compatible with OpenRouter and OpenAI

## 🔧 Development

### Adding New Models

To add support for new AI models:

1. Update `LLM_MODELS` in `src/services/aiService.js`:
```javascript
export const LLM_MODELS = {
  SCRIPT_GENERATION: {
    'new-provider/model-name': 'Display Name',
    // ... existing models
  }
}
```

2. The ModelSelector component will automatically display the new option.

### Adding Video Providers

To integrate new video generation providers:

1. Add to `VIDEO_PROVIDERS` in `src/services/aiService.js`
2. Update the `generateSingleVideo` function with provider-specific parameters
3. Implement provider-specific API calls

### Custom Styling

The application uses Tailwind CSS with custom design tokens. Key classes:
- `card` - Standard card container
- `btn-primary` - Primary action buttons
- `btn-secondary` - Secondary action buttons
- `input-field` - Form input styling

## 🚀 Deployment

### Environment Variables for Production

Ensure these environment variables are set in your production environment:

```env
VITE_OPENROUTER_API_KEY=your_production_openrouter_key
VITE_FALAI_API_KEY=your_production_falai_key
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔒 Security Considerations

⚠️ **Important**: This implementation uses client-side API calls for demonstration purposes. For production use:

1. **Move API calls to backend**: Implement server-side proxy endpoints
2. **Secure API keys**: Store keys server-side, never expose in client code
3. **Implement authentication**: Add user authentication and authorization
4. **Rate limiting**: Implement proper rate limiting and usage tracking
5. **Input validation**: Add comprehensive input validation and sanitization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the [Issues](https://github.com/vistara-apps/this-is-a-9319/issues) page
2. Review the documentation above
3. Create a new issue with detailed information

---

**Built with ❤️ using React, Vite, Tailwind CSS, and modern AI APIs**