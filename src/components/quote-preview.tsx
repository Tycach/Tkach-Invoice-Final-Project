
"use client";

import React from "react";
import Image from "next/image";
import { format } from "date-fns";
import { useQuoteStore } from "@/store/quote-store";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/utils";
import type { LineItem } from "@/lib/types";

export const PAGE_WIDTH = 820;
export const PAGE_MARGIN = 40;

interface QuotePreviewProps {
  lineItemsChunk?: LineItem[];
  isLastPage?: boolean;
  currentPage?: number;
  totalPages?: number;
  showTotalsOverride?: boolean;
  showPaymentDetailsOverride?: boolean;
  termsChunkOverride?: string[];
}


export const getNumberedNotes = (notesText: string) => {
  if (!notesText) return [];
  return notesText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      return line.replace(/^\d+[\.\)]\s*/, '').replace(/^-\s*/, '');
    });
};

const QuotePreview = React.forwardRef<HTMLDivElement, QuotePreviewProps>((
  { lineItemsChunk, isLastPage, currentPage, totalPages, showTotalsOverride, showPaymentDetailsOverride, termsChunkOverride }, 
  ref
) => {
  const store = useQuoteStore();

  const {
    companyName,
    companyAddress,
    companyEmail,
    companyPhone,
    companyLogo,
    clientName,
    clientAddress,
    clientEmail,
    clientPhone,
    quoteNumber,
    issueDate,
    validityDate,
    notes,
    paymentMethod,
    paymentDetails,
    lineItems: allLineItems,
    tax,
    discount,
    subtotal,
    grandTotal,
    currency,
    showWatermark,
  } = store;

  const itemsToRender = lineItemsChunk || allLineItems;
  const showTotals = showTotalsOverride ?? isLastPage ?? true;
  const showPayment = showPaymentDetailsOverride ?? true;
  const termsToRender = termsChunkOverride ?? getNumberedNotes(notes);

  const shouldShowTerms = termsChunkOverride !== undefined
    ? termsChunkOverride.length > 0
    : showTotals && termsToRender.length > 0;

  const hasExplicitChunk = lineItemsChunk !== undefined;
  const hideTable = hasExplicitChunk && lineItemsChunk.length === 0;

  const taxAmount = subtotal * (tax / 100);
  const discountAmount = subtotal * (discount / 100);

  const renderPaymentDetails = () => {
    switch(paymentMethod) {
      case 'bank':
        return (
          <>
            <p><span className="font-bold">Bank Name:</span> {paymentDetails.bankName || "N/A"}</p>
            <p><span className="font-bold">Account Number:</span> {paymentDetails.accountNumber || "N/A"}</p>
          </>
        )
      case 'till':
        return (
          <p><span className="font-bold">Till Number:</span> {paymentDetails.tillNumber || "N/A"}</p>
        )
      case 'paybill':
        return (
          <>
            <p><span className="font-bold">Business Number:</span> {paymentDetails.paybillNumber || "N/A"}</p>
            <p><span className="font-bold">Account Number:</span> {paymentDetails.accountNumber || "N/A"}</p>
          </>
        )
      default:
        return null;
    }
  }

  const renderContent = () => (
    <div className="relative overflow-hidden bg-white text-gray-900 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col font-sans min-h-0 md:min-h-[1123px]">
      {companyLogo && showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 p-12">
          <div className="relative w-full h-full max-w-[70%] max-h-[70%] opacity-15">
            <Image
              src={companyLogo}
              alt=""
              fill
              objectFit="contain"
              priority
              crossOrigin="anonymous"
            />
          </div>
        </div>
      )}
      <header className="flex flex-wrap justify-between items-start pb-6 border-b-2 border-gray-200 gap-2 sm:gap-4 relative z-10">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
              {companyLogo && (
                  <div className="relative h-12 w-12 sm:h-16 sm:w-16 shrink-0">
                      <Image
                          src={companyLogo}
                          alt={`${companyName || "Company"} Logo`}
                          fill
                          objectFit="contain"
                          crossOrigin="anonymous"
                      />
                  </div>
              )}
              <div className="min-w-0">
                  <h1 className="text-base sm:text-lg md:text-2xl font-bold uppercase tracking-wider text-gray-800 break-words">{companyName || "Your Company"}</h1>
                  <p className="text-xs sm:text-sm text-gray-500 break-all">{companyEmail}</p>
              </div>
          </div>
          <div className="text-right shrink-0 ml-auto">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold uppercase text-blue-600">Quotation</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Quotation no: {quoteNumber}</p>
              <p className="text-xs sm:text-sm text-gray-600">{format(issueDate, 'dd MMMM yyyy')}</p>
          </div>
      </header>

      <section className="relative z-10 mt-8 mb-12 flex flex-col sm:flex-row justify-between gap-8">
          <div className="mb-2">
              <h3 className="text-sm font-semibold uppercase text-gray-500">Quotation to:</h3>
              <p className="text-base sm:text-lg font-bold text-gray-800">{clientName || "Client Name"}</p>
              <p className="text-xs sm:text-sm text-gray-600 break-all">{clientEmail}</p>
              <p className="text-xs sm:text-sm text-gray-600">{clientPhone}</p>
              <p className="text-xs sm:text-sm text-gray-600">{clientAddress}</p>
          </div>
           <div className="mb-2 text-left sm:text-right">
              <h3 className="text-sm font-semibold uppercase text-gray-500">From:</h3>
              <p className="text-base sm:text-lg font-bold text-gray-800">{companyName || "Your Company"}</p>
              <p className="text-xs sm:text-sm text-gray-600 break-all">{companyEmail}</p>
              <p className="text-xs sm:text-sm text-gray-600">{companyPhone}</p>
              <p className="text-xs sm:text-sm text-gray-600">{companyAddress}</p>
          </div>
      </section>

      {!hideTable && (
        <section className="relative z-10 flex-grow">
            <div className="w-full overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-blue-600 hover:bg-blue-600">
                            <TableHead className="text-white font-semibold uppercase text-[11px] sm:text-sm w-8 sm:w-12">No</TableHead>
                            <TableHead className="text-white font-semibold uppercase text-[11px] sm:text-sm min-w-[100px] w-auto">Description</TableHead>
                            <TableHead className="text-white font-semibold uppercase text-[11px] sm:text-sm text-right w-16 sm:w-20 md:w-24">Qty</TableHead>
                            <TableHead className="text-white font-semibold uppercase text-[11px] sm:text-sm text-right w-16 sm:w-20 md:w-24">Price</TableHead>
                            <TableHead className="text-white font-semibold uppercase text-[11px] sm:text-sm text-right w-20 sm:w-24 md:w-28">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {itemsToRender.map((item, index) => (
                            <TableRow key={item.id} className="border-b border-gray-200">
                                <TableCell className="py-3 text-xs sm:text-sm text-gray-700">{index + 1 + (lineItemsChunk ? (currentPage! - 1) * 10 : 0)}</TableCell>
                                <TableCell className="font-medium py-3 text-xs sm:text-sm text-gray-800">{item.description || "Item Description"}</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{item.quantity} {item.unit || "pcs"}</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{formatCurrency(item.unitPrice, currency)}</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(item.quantity * item.unitPrice, currency)}</TableCell>
                            </TableRow>
                        ))}
                        {!hasExplicitChunk && itemsToRender.length === 0 && (
                            <TableRow className="border-b border-gray-200">
                                <TableCell className="py-3 text-xs sm:text-sm text-gray-700">1</TableCell>
                                <TableCell className="font-medium py-3 text-xs sm:text-sm text-gray-800">Sample Item</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">1 pcs</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{formatCurrency(0, currency)}</TableCell>
                                <TableCell className="text-right py-3 text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(0, currency)}</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </section>
      )}
      
      {showTotals && (
        <section className="relative z-10 mt-8 flex flex-col gap-6">
            <div className="flex justify-end">
                <div className="w-full max-w-xs sm:max-w-sm">
                    <div className="flex justify-between items-center py-2">
                        <span className="text-xs sm:text-sm text-gray-600">Sub Total:</span>
                        <span className="text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(subtotal, currency)}</span>
                    </div>
                     {tax > 0 && (
                        <div className="flex justify-between items-center py-2">
                           <span className="text-xs sm:text-sm text-gray-600">Tax ({tax}%):</span>
                           <span className="text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(taxAmount, currency)}</span>
                        </div>
                     )}
                     {discount > 0 && (
                        <div className="flex justify-between items-center py-2">
                           <span className="text-xs sm:text-sm text-gray-600">Discount ({discount}%):</span>
                           <span className="text-xs sm:text-sm font-semibold text-gray-800">-{formatCurrency(discountAmount, currency)}</span>
                        </div>
                     )}
                    <div className="flex justify-between items-center bg-blue-600 text-white p-3 rounded-md mt-2">
                        <span className="text-sm sm:text-base font-bold uppercase">Grand Total:</span>
                        <span className="text-sm sm:text-base font-bold">{formatCurrency(grandTotal, currency)}</span>
                    </div>
                </div>
            </div>

            {showPayment && (
              <div className="border-t border-gray-100 pt-4">
                  <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Payment Method:</h4>
                  <div className="text-xs sm:text-sm text-gray-700 font-bold">
                      {renderPaymentDetails()}
                  </div>
              </div>
            )}
        </section>
      )}

      {shouldShowTerms && (
        <section className="relative z-10 mt-2">
            <div className="mt-2">
                <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Terms and Conditions:</h4>
                <ol className="list-decimal pl-4 space-y-1">
                    {termsToRender.map((note, index) => (
                        <li key={index} className="text-xs text-gray-600 font-bold">
                            {note}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
      )}

      <footer className="relative z-10 mt-auto pt-6 border-t-2 border-gray-200 text-center text-xs text-gray-500">
          {totalPages && totalPages > 1 && (
            <p className="mb-2">Page {currentPage} of {totalPages}</p>
          )}
          <p>Thank you for your business with us!</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 mt-2">
              <span>{companyPhone}</span>
              <span className="hidden sm:inline">|</span>
              <span className="break-all">{companyEmail}</span>
               <span className="hidden sm:inline">|</span>
              <span>{companyAddress}</span>
          </div>
      </footer>
    </div>
  );

  return (
    <div ref={ref} className="shadow-lg rounded-lg border dark:border-border-color border-border-color-light dark:bg-surface/80 bg-surface-light/80 backdrop-blur-sm w-full max-w-4xl mx-auto">
        {renderContent()}
    </div>
  );
});

QuotePreview.displayName = "QuotePreview";

export default QuotePreview;
