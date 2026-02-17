import { create } from 'zustand';
import { type QuoteState, type QuoteActions, type PaymentMethod } from '@/lib/types';
import { format } from 'date-fns';

const generateQuoteNumber = () => `Q-${format(new Date(), 'yyyyMMdd')}-${Math.floor(1000 + Math.random() * 9000)}`;

export const getInitialState = (): QuoteState => ({
  companyName: '',
  companyAddress: '',
  companyEmail: '',
  companyPhone: '',
  companyLogo: null,
  clientName: '',
  clientCompany: '',
  clientAddress: '',
  clientEmail: '',
  clientPhone: '',
  quoteNumber: generateQuoteNumber(),
  issueDate: new Date(),
  validityDate: new Date(new Date().setDate(new Date().getDate() + 30)),
  notes: 'Thank you for your business. All payments are due within 30 days. Late payments are subject to a fee.',
  lineItems: [],
  tax: 16.0,
  discount: 0,
  currency: 'KES',
  subtotal: 0,
  grandTotal: 0,
  paymentMethod: 'bank',
  paymentDetails: {
    bankName: '',
    accountNumber: '',
    tillNumber: '',
    paybillNumber: '',
  },
});

export const useQuoteStore = create<QuoteState & QuoteActions>((set, get) => ({
  ...getInitialState(),
  updateField: (field, value) => {
    set({ [field]: value });
    if (['tax', 'discount', 'lineItems'].includes(String(field)) || (typeof value === 'object' && value !== null)) {
      get().calculateTotals();
    }
  },
  updatePaymentDetail: (field, value) => {
    set(state => ({
      paymentDetails: {
        ...state.paymentDetails,
        [field]: value
      }
    }));
  },
  setLogo: (logo) => set({ companyLogo: logo }),
  addLineItem: () => {
    set((state) => ({
      lineItems: [...state.lineItems, { id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: 0 }],
    }));
    get().calculateTotals();
  },
  updateLineItem: (id, updatedItem) => {
    set((state) => ({
      lineItems: state.lineItems.map((item) =>
        item.id === id ? { ...item, ...updatedItem } : item
      ),
    }));
    get().calculateTotals();
  },
  removeLineItem: (id) => {
    set((state) => ({
      lineItems: state.lineItems.filter((item) => item.id !== id),
    }));
    get().calculateTotals();
  },
  calculateTotals: () => {
    set((state) => {
      const subtotal = state.lineItems.reduce((acc, item) => acc + (item.quantity || 0) * (item.unitPrice || 0), 0);
      const taxAmount = subtotal * ((state.tax || 0) / 100);
      const discountAmount = subtotal * ((state.discount || 0) / 100);
      const grandTotal = subtotal + taxAmount - discountAmount;
      return { subtotal, grandTotal };
    });
  },
  resetToInitial: () => {
    const initialState = getInitialState();
    const newQuoteNumberState = {...initialState, quoteNumber: generateQuoteNumber()};
    set(newQuoteNumberState);
    get().calculateTotals();
  },
  setQuoteState: (newState) => {
    set(newState);
    get().calculateTotals();
  },
}));

// Initialize totals on load
useQuoteStore.getState().calculateTotals();
