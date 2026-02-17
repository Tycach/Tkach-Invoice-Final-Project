'use server';

/**
 * @fileOverview This file contains the Genkit flow for intelligently saving quotation drafts.
 *
 * The flow uses AI to determine when to save a draft based on user input.
 * It exports the saveDraft function, SaveDraftInput type, and SaveDraftOutput type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SaveDraftInputSchema = z.object({
  companyName: z.string().optional(),
  companyAddress: z.string().optional(),
  companyEmail: z.string().optional(),
  companyPhone: z.string().optional(),
  clientName: z.string().optional(),
  clientCompany: z.string().optional(),
  clientAddress: z.string().optional(),
  clientEmail: z.string().optional(),
  clientPhone: z.string().optional(),
  quoteNumber: z.string().optional(),
  issueDate: z.string().optional(),
  validityDate: z.string().optional(),
  notes: z.string().optional(),
  lineItems: z.array(z.object({
    description: z.string().optional(),
    quantity: z.number().optional(),
    unitPrice: z.number().optional(),
  })).optional(),
});

export type SaveDraftInput = z.infer<typeof SaveDraftInputSchema>;

const SaveDraftOutputSchema = z.object({
  shouldSave: z.boolean().describe('Whether the draft should be saved based on user input.'),
  reason: z.string().describe('The AI\'s reasoning for recommending to save or not save the draft.'),
});

export type SaveDraftOutput = z.infer<typeof SaveDraftOutputSchema>;

export async function saveDraft(input: SaveDraftInput): Promise<SaveDraftOutput> {
  return saveDraftFlow(input);
}

const saveDraftPrompt = ai.definePrompt({
  name: 'saveDraftPrompt',
  input: {schema: SaveDraftInputSchema},
  output: {schema: SaveDraftOutputSchema},
  prompt: `You are an AI assistant that helps determine when to save a quotation draft.

  You will receive information about the quotation draft, including company details, client details, and line items.
  Your task is to analyze the input and determine if the draft should be saved automatically.

  Consider the following factors:
  - How much data has been entered so far?
  - Has the user entered data in multiple fields?
  - Are there multiple line items?

  If the user has entered a significant amount of data, or has spent a reasonable amount of time working on the draft, you should recommend saving the draft.
  If the draft is mostly empty, or only a few fields have been filled, you should not recommend saving the draft.

  Return a JSON object with the following properties:
  - shouldSave: a boolean value indicating whether the draft should be saved.
  - reason: a string explaining your reasoning for recommending to save or not save the draft.

  Here is the quotation draft data:
  {{#if companyName}}Company Name: {{{companyName}}}{{/if}}
  {{#if companyAddress}}Company Address: {{{companyAddress}}}{{/if}}
  {{#if companyEmail}}Company Email: {{{companyEmail}}}{{/if}}
  {{#if companyPhone}}Company Phone: {{{companyPhone}}}{{/if}}
  {{#if clientName}}Client Name: {{{clientName}}}{{/if}}
  {{#if clientCompany}}Client Company: {{{clientCompany}}}{{/if}}
  {{#if clientAddress}}Client Address: {{{clientAddress}}}{{/if}}
  {{#if clientEmail}}Client Email: {{{clientEmail}}}{{/if}}
  {{#if clientPhone}}Client Phone: {{{clientPhone}}}{{/if}}
  {{#if quoteNumber}}Quote Number: {{{quoteNumber}}}{{/if}}
  {{#if issueDate}}Issue Date: {{{issueDate}}}{{/if}}
  {{#if validityDate}}Validity Date: {{{validityDate}}}{{/if}}
  {{#if notes}}Notes: {{{notes}}}{{/if}}
  {{#if lineItems}}
  Line Items:
  {{#each lineItems}}
  - Description: {{{description}}}, Quantity: {{{quantity}}}, Unit Price: {{{unitPrice}}}
  {{/each}}
  {{/if}}
  `,
});

const saveDraftFlow = ai.defineFlow(
  {
    name: 'saveDraftFlow',
    inputSchema: SaveDraftInputSchema,
    outputSchema: SaveDraftOutputSchema,
  },
  async input => {
    const {output} = await saveDraftPrompt(input);
    return output!;
  }
);
