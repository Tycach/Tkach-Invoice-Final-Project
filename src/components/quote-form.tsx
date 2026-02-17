
"use client";

import { useQuoteStore } from "@/store/quote-store";
import { LogoUploader } from "./logo-uploader";
import { formatCurrency } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import type { PaymentMethod } from "@/lib/types";

export default function QuoteForm() {
  const {
    companyName,
    companyAddress,
    companyEmail,
    companyPhone,
    clientName,
    clientAddress,
    clientEmail,
    clientPhone,
    quoteNumber,
    issueDate,
    validityDate,
    lineItems,
    tax,
    discount,
    currency,
    subtotal,
    grandTotal,
    paymentMethod,
    paymentDetails,
    updateField,
    updatePaymentDetail,
    addLineItem,
    updateLineItem,
    removeLineItem,
  } = useQuoteStore();

  const renderPaymentFields = () => {
    switch (paymentMethod) {
      case 'bank':
        return (
          <>
            <label className="flex flex-col w-full">
              <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
                Bank Name
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
                placeholder="e.g. Equity Bank"
                value={paymentDetails.bankName}
                onChange={(e) => updatePaymentDetail("bankName", e.target.value)}
              />
            </label>
            <label className="flex flex-col w-full">
              <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
                Account Number
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
                placeholder="e.g. 1234567890"
                value={paymentDetails.accountNumber}
                onChange={(e) => updatePaymentDetail("accountNumber", e.target.value)}
              />
            </label>
          </>
        );
      case 'till':
        return (
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Till Number
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="e.g. 123456"
              value={paymentDetails.tillNumber}
              onChange={(e) => updatePaymentDetail("tillNumber", e.target.value)}
            />
          </label>
        );
      case 'paybill':
        return (
          <>
            <label className="flex flex-col w-full">
              <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
                Business Number
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
                placeholder="e.g. 247247"
                value={paymentDetails.paybillNumber}
                onChange={(e) => updatePaymentDetail("paybillNumber", e.target.value)}
              />
            </label>
            <label className="flex flex-col w-full">
              <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
                Account Number
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
                placeholder="Your Name or Q-Number"
                value={paymentDetails.accountNumber}
                onChange={(e) => updatePaymentDetail("accountNumber", e.target.value)}
              />
            </label>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <details
        className="flex flex-col rounded-none border dark:border-border-color border-border-color-light dark:bg-surface/50 bg-surface-light/50 backdrop-blur-sm group"
        open
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-4">
          <p className="dark:text-primary text-primary-light font-display text-sm font-medium uppercase tracking-wider">
            Company Details
          </p>
          <span className="material-symbols-outlined dark:text-primary text-primary-light group-open:rotate-180 transition-transform">
            expand_more
          </span>
        </summary>
        <div className="p-4 flex flex-col gap-4 pt-2 border-t dark:border-border-color border-border-color-light">
          <LogoUploader />
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Company Name
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="Your Company Inc."
              value={companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Address
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="123 Business Rd, Suite 456"
              value={companyAddress}
              onChange={(e) => updateField("companyAddress", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Email
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="contact@yourcompany.com"
              type="email"
              value={companyEmail}
              onChange={(e) => updateField("companyEmail", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Phone
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="+254 712 345 678"
              type="tel"
              value={companyPhone}
              onChange={(e) => updateField("companyPhone", e.target.value)}
            />
          </label>
        </div>
      </details>
      <details
        className="flex flex-col rounded-none border dark:border-border-color border-border-color-light dark:bg-surface/50 bg-surface-light/50 backdrop-blur-sm group"
        open
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-4">
          <p className="dark:text-primary text-primary-light font-display text-sm font-medium uppercase tracking-wider">
            Client Details
          </p>
          <span className="material-symbols-outlined dark:text-primary text-primary-light group-open:rotate-180 transition-transform">
            expand_more
          </span>
        </summary>
        <div className="p-4 flex flex-col gap-4 pt-2 border-t dark:border-border-color border-border-color-light">
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Client Name
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="John Doe"
              value={clientName}
              onChange={(e) => updateField("clientName", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Client Address
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="456 Client Ave, Apt 789"
              value={clientAddress}
              onChange={(e) => updateField("clientAddress", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Client Email
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="johndoe@email.com"
              type="email"
              value={clientEmail}
              onChange={(e) => updateField("clientEmail", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Client Phone
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="+254 709 876 543"
              type="tel"
              value={clientPhone}
              onChange={(e) => updateField("clientPhone", e.target.value)}
            />
          </label>
        </div>
      </details>

      <div className="flex flex-col gap-4 pt-3">
        <div className="flex flex-col sm:flex-row items-end gap-4">
          <label className="flex flex-col w-full sm:w-auto sm:flex-1">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Quote Number
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              placeholder="#001"
              value={quoteNumber}
              onChange={(e) => updateField("quoteNumber", e.target.value)}
            />
          </label>
          <label className="flex flex-col w-full sm:w-auto sm:flex-1">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Issue Date
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              type="date"
              value={format(issueDate, 'yyyy-MM-dd')}
              onChange={(e) => updateField("issueDate", new Date(e.target.value))}
            />
          </label>
          <label className="flex flex-col w-full sm:w-auto sm:flex-1">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Validity Date
            </p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-12 placeholder:text-zinc-500 p-3 text-sm"
              type="date"
              value={format(validityDate, 'yyyy-MM-dd')}
              onChange={(e) => updateField("validityDate", new Date(e.target.value))}
            />
          </label>
        </div>
      </div>

      <h3 className="dark:text-primary text-primary-light font-display text-sm font-medium uppercase tracking-wider pb-2 pt-4">
        Line Items
      </h3>
      <div className="flex flex-col gap-3">
        {lineItems.map((item, index) => (
          <div
            key={item.id}
            className="border dark:border-border-color border-border-color-light dark:bg-surface/50 bg-surface-light/50 backdrop-blur-sm p-3 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
               <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-10 p-2 text-base font-medium leading-normal bg-transparent border-transparent"
                placeholder="Item description"
                value={item.description}
                onChange={(e) =>
                  updateLineItem(item.id, { description: e.target.value })
                }
              />
              <button
                className="text-accent hover:text-accent/80"
                onClick={() => removeLineItem(item.id)}
              >
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-end gap-3">
              <label className="flex flex-col flex-1 w-full">
                <p className="text-xs font-medium uppercase tracking-wider dark:text-zinc-500 text-text-muted-light pb-1.5">
                  Qty
                </p>
                <input
                  className="form-input flex w-full min-w-0 flex-1 rounded-sm dark:text-zinc-200 text-text-light h-10 px-2 text-sm"
                  placeholder="1"
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateLineItem(item.id, {
                      quantity: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </label>
              <label className="flex flex-col flex-1 w-full">
                <p className="text-xs font-medium uppercase tracking-wider dark:text-zinc-500 text-text-muted-light pb-1.5">
                  Unit Price
                </p>
                <input
                  className="form-input flex w-full min-w-0 flex-1 rounded-sm dark:text-zinc-200 text-text-light h-10 px-2 text-sm"
                  placeholder="0"
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateLineItem(item.id, {
                      unitPrice: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </label>
              <div className="flex flex-col flex-1 w-full">
                <p className="text-xs font-medium uppercase tracking-wider dark:text-zinc-500 text-text-muted-light pb-1.5">
                  Total
                </p>
                <p className="dark:text-primary text-primary-light text-base font-medium h-10 flex items-center px-2">
                  {formatCurrency(item.quantity * item.unitPrice, currency)}
                </p>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addLineItem}
          className="flex items-center justify-center gap-2 rounded-none border-2 border-dashed dark:border-primary/50 border-primary-light/50 h-14 dark:text-primary text-primary-light font-bold uppercase tracking-wider text-sm dark:hover:bg-primary/10 hover:bg-primary-light/10 transition-colors"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span>Add New Item</span>
        </button>
      </div>

       <details
        className="flex flex-col rounded-none border dark:border-border-color border-border-color-light dark:bg-surface/50 bg-surface-light/50 backdrop-blur-sm group mt-6"
        open
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-4">
          <p className="dark:text-primary text-primary-light font-display text-sm font-medium uppercase tracking-wider">
            Payment Details
          </p>
          <span className="material-symbols-outlined dark:text-primary text-primary-light group-open:rotate-180 transition-transform">
            expand_more
          </span>
        </summary>
        <div className="p-4 flex flex-col gap-4 pt-2 border-t dark:border-border-color border-border-color-light">
          <label className="flex flex-col w-full">
            <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
              Payment Method
            </p>
            <Select
              value={paymentMethod}
              onValueChange={(value) => updateField("paymentMethod", value as PaymentMethod)}
            >
              <SelectTrigger className="form-select h-12 text-sm">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bank">Bank</SelectItem>
                <SelectItem value="till">M-Pesa Till</SelectItem>
                <SelectItem value="paybill">M-Pesa Paybill</SelectItem>
              </SelectContent>
            </Select>
          </label>
          {renderPaymentFields()}
        </div>
      </details>

      <div className="mt-6">
        <div className="flex flex-col gap-3 border dark:border-border-color border-border-color-light dark:bg-surface/50 bg-surface-light/50 backdrop-blur-sm p-4">
          <div className="flex justify-between items-center text-sm">
            <p className="dark:text-zinc-400 text-text-muted-light">
              Subtotal
            </p>
            <p className="font-medium dark:text-zinc-200 text-text-light">
              {formatCurrency(subtotal, currency)}
            </p>
          </div>
          <div className="flex justify-between items-center text-sm">
            <p className="dark:text-zinc-400 text-text-muted-light">
              Tax (%)
            </p>
            <input
              id="tax"
              type="number"
              value={tax}
              onChange={(e) =>
                updateField("tax", parseFloat(e.target.value) || 0)
              }
              className="form-input w-20 text-right rounded-sm dark:text-zinc-200 text-text-light h-9 px-2 text-sm"
              placeholder="0"
            />
          </div>
          <div className="flex justify-between items-center text-sm">
            <p className="dark:text-zinc-400 text-text-muted-light">
              Discount (%)
            </p>
            <input
              id="discount"
              type="number"
              value={discount}
              onChange={(e) =>
                updateField("discount", parseFloat(e.target.value) || 0)
              }
              className="form-input w-20 text-right rounded-sm dark:text-zinc-200 text-text-light h-9 px-2 text-sm"
              placeholder="0"
            />
          </div>
           <div className="flex justify-between items-center text-sm">
             <p className="dark:text-zinc-400 text-text-muted-light">
               Currency
             </p>
            <Select
              value={currency}
              onValueChange={(value) => updateField("currency", value)}
            >
              <SelectTrigger className="w-28 form-select text-sm h-9">
                <SelectValue placeholder="Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="KES">KES</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="my-2 border-t border-dashed dark:border-border-color border-border-color-light"></div>
          <div className="flex justify-between items-center text-lg">
            <p className="dark:text-primary text-primary-light font-display uppercase tracking-wider">
              Grand Total
            </p>
            <p className="font-bold dark:text-primary text-primary-light">
              {formatCurrency(grandTotal, currency)}
            </p>
          </div>
        </div>
      </div>
      <div className="py-3 mt-3">
        <label className="flex flex-col w-full">
          <p className="dark:text-zinc-400 text-text-muted-light text-xs font-medium uppercase tracking-wider pb-2">
            Notes / Terms
          </p>
          <textarea
            id="notes"
            value={useQuoteStore().notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Payment is due within 30 days..."
            rows={4}
            className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-sm dark:text-zinc-200 text-text-light h-28 placeholder:text-zinc-500 p-3 text-sm"
          ></textarea>
        </label>
      </div>
    </div>
  );
}

    