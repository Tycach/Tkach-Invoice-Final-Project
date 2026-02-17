# Getting Started with Google Genkit – A Beginner’s Guide

## 1. Title & Objective
**Project Title**: Enhancing Web Apps with Google Genkit

**Technology Chosen**: Google Genkit (AI Integration Framework)
**Rationale**: Google Genkit simplifies the process of integrating powerful AI models like Gemini into TypeScript applications. It provides a robust set of tools for creating "flows" that handle complex AI tasks reliably.
**End Goal**: Implement a "Smart Invoice Summary" feature that uses AI to analyze invoice data and provide a human-readable summary.

---

## 2. Quick Summary of the Technology
**What is it?**: Google Genkit is an open-source framework designed to help developers build, deploy, and monitor AI-powered applications.
**Where is it used?**: It is primarily used in Node.js and TypeScript environments to wrap Large Language Model (LLM) calls in structured, testable, and observable workflows.
**Real-world Example**: A customer support bot that uses Genkit to fetch relevant documentation, summarize it, and then draft a response based on the user's specific query.

---

## 3. System Requirements
- **OS**: Windows (as used in this development environment)
- **Tools/Editors**: VS Code, Node.js (v18 or higher)
- **Environment Variables**: Google Cloud API Key (for Gemini access)
- **Packages**:
  - `genkit` (Core framework)
  - `@genkit-ai/google-genai` (Plugin for Google AI models)
  - `genkit-cli` (For local development and debugging)

---

## 4. Installation & Setup Instructions
To get started with Genkit in an existing Next.js project:

### Step 1: Install Genkit dependencies
```bash
npm install genkit @genkit-ai/google-genai
npm install -D genkit-cli
```

### Step 2: Initialize Genkit
You can initialize Genkit using the CLI:
```bash
npx genkit init
```

### Step 3: Configure Genkit
Create a `src/ai/genkit.ts` file to initialize the framework:
```typescript
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash', // Use the latest Gemini model
});
```

---

## 5. Minimal Working Example: Invoice Summary Flow
This example shows a Genkit flow that takes structured invoice data and uses AI to generate a natural language summary.

### Source Code (`src/ai/invoice-summary.ts`)
```typescript
import { z } from 'zod';
import { ai } from './genkit';

// 1. Define the input schema
export const InvoiceSchema = z.object({
  invoiceNumber: z.string(),
  clientName: z.string(),
  totalAmount: z.number(),
  items: z.array(z.object({ description: z.string(), price: z.number() })),
});

// 2. Define the Flow
export const summaryFlow = ai.defineFlow(
  {
    name: 'summaryFlow',
    inputSchema: InvoiceSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const prompt = `Summarize invoice ${input.invoiceNumber} for ${input.clientName}. Total: $${input.totalAmount}.`;
    const { text } = await ai.generate(prompt);
    return text;
  }
);
```

### Expected Output
When run, the AI might return:
> "Invoice #INV-001 for Acme Corp totals $1,250.00, covering professional services and software licenses."

---

## 6. AI Prompt Journal
### Learning reflections:
- **Prompt used**: "Explain how Google Genkit flows work to a beginner TypeScript developer."
- **AI's response summary**: The AI explained that a "flow" is like a typed function that can be observed and managed. It highlighted that flows help in debugging because every step is logged.
- **Evaluation**: This helped me understand why Genkit is better than just calling an API directly.

---

## 7. Common Issues & Fixes
- **Issue**: API Key not found.
- **Fix**: Ensure the `GOOGLE_GENAI_API_KEY` is set in your `.env` file.

---

## 8. References
- [Official Genkit Documentation](https://firebase.google.com/docs/genkit)
- [Genkit GitHub Repository](https://github.com/firebase/genkit)
- [Intro to Google Genkit (Video)](https://youtu.be/3p1P5grjXIQ?si=b64FUEgGitMMds6U)
