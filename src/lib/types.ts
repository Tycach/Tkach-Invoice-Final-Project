export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export type PaymentMethod = 'bank' | 'till' | 'paybill' | '';

export interface QuoteState {
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  companyLogo: string | null;
  clientName: string;
  clientCompany: string;
  clientAddress: string;
  clientEmail: string;
  clientPhone: string;
  quoteNumber: string;
  issueDate: Date;
  validityDate: Date;
  notes: string;
  lineItems: LineItem[];
  tax: number;
  discount: number;
  currency: string;
  subtotal: number;
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentDetails: {
    bankName?: string;
    accountNumber?: string;
    tillNumber?: string;
    paybillNumber?: string;
  };
}

export interface QuoteActions {
  updateField: <K extends keyof QuoteState>(field: K, value: QuoteState[K]) => void;
  setLogo: (logo: string | null) => void;
  addLineItem: () => void;
  updateLineItem: (id: string, updatedItem: Partial<LineItem>) => void;
  removeLineItem: (id: string) => void;
  calculateTotals: () => void;
  resetToInitial: () => void;
  setQuoteState: (newState: Partial<QuoteState>) => void;
  updatePaymentDetail: (field: keyof QuoteState['paymentDetails'], value: string) => void;
}
