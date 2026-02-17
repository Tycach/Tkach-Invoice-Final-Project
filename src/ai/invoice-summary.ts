import { z } from 'zod';
import { ai } from './genkit';

/**
 * Define the schema for the invoice data.
 * This ensures that the AI receives structured data.
 */
export const InvoiceSchema = z.object({
  invoiceNumber: z.string(),
  clientName: z.string(),
  date: z.string(),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number(),
    price: z.number(),
  })),
  totalAmount: z.number(),
});

/**
 * Define a Genkit Flow for summarizing an invoice.
 * Flows are the core building blocks of Genkit applications.
 */
export const summaryFlow = ai.defineFlow(
  {
    name: 'summaryFlow',
    inputSchema: InvoiceSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    // Construct a specific prompt for the LLM
    const prompt = `
      Please summarize the following invoice for the client ${input.clientName}.
      Invoice Number: ${input.invoiceNumber}
      Date: ${input.date}
      Total Amount: $${input.totalAmount}
      Items: ${input.items.map(item => `${item.quantity}x ${item.description} at $${item.price}`).join(', ')}

      Provide a concise 2-sentence summary suitable for a dashboard display.
    `;

    // Call the LLM (Gemini)
    const { text } = await ai.generate(prompt);

    return text;
  }
);
