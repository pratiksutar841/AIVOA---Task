# **App Name**: HCP Insight Hub

## Core Features:

- AI-powered Conversational Logging: Engage with a 'LangGraph' AI agent (utilizing Groq's gemma2-9b-it/llama-3.3-70b-versatile LLMs as a tool) to log HCP interactions through a conversational chat interface, automatically summarizing and extracting key entities from the dialogue.
- Structured Interaction Form: Provide a traditional, structured form for manual input of detailed HCP interaction data, offering flexibility for varied logging preferences.
- HCP Interaction Storage: Securely store all logged HCP interaction data, regardless of input method, into a robust MySQL/Postgres SQL database.
- HCP Profile Management: Manage and view essential profiles for Healthcare Professionals, facilitating easy selection and reference when logging interactions.
- Interaction History Dashboard: Access a comprehensive dashboard displaying all past HCP interactions, complete with search and filter functionalities for efficient review.
- AI-assisted Interaction Editing Tool: Utilize a 'LangGraph' AI agent (powered by Groq's LLMs as a tool) to modify previously logged interaction data through guided prompts, ensuring data accuracy and enabling quick updates.

## Style Guidelines:

- Primary color: A professional and trustworthy deep blue (#2E5CAA) to represent reliability and depth of insight in an 'AI-first' CRM for HCPs. This choice reflects a calm, data-driven approach without being overly corporate.
- Background color: A very light, desaturated cool grey-blue (#EEF1F4). This subtly tinted off-white provides a clean, open canvas for content, ensuring readability in a professional application while maintaining visual harmony with the primary hue.
- Accent color: A vibrant, clear cyan (#34D0E8) to provide a refreshing contrast for interactive elements, highlights, and calls to action. Its analogous hue to the primary adds to the sense of innovation and clarity without clashing.
- Body and headline font: 'Inter' (sans-serif) for its modern, legible, and professional appearance, as explicitly requested by the user. Note: currently only Google Fonts are supported.
- Employ a consistent set of crisp, modern line icons that communicate actions and information clearly, avoiding overly complex or decorative elements to maintain a professional aesthetic suitable for healthcare professionals.
- Utilize a clean, card-based layout for data display and interaction summaries, allowing for clear separation of information, improved readability, and responsiveness across devices.
- Implement subtle and purposeful micro-animations for transitions and feedback (e.g., when saving an interaction or an AI agent processes input) to enhance the user experience without causing distraction.