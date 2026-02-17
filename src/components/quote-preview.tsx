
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
}


const QuotePreview = React.forwardRef<HTMLDivElement, QuotePreviewProps>((
  { lineItemsChunk, isLastPage, currentPage, totalPages }, 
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
  } = store;

  const itemsToRender = lineItemsChunk || allLineItems;
  const showTotals = isLastPage ?? true;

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
    <div className="bg-white text-gray-900 p-6 sm:p-8 md:p-12 flex flex-col font-sans min-h-[1123px]">
      <header className="flex justify-between items-start pb-6 border-b-2 border-gray-200 gap-4">
          <div className="flex items-center gap-4">
              {companyLogo && (
                  <div className="relative h-16 w-16">
                      <Image
                          src={companyLogo}
                          alt={`${companyName || "Company"} Logo`}
                          fill
                          objectFit="contain"
                          crossOrigin="anonymous"
                      />
                  </div>
              )}
              <div>
                  <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-gray-800">{companyName || "Your Company"}</h1>
                  <p className="text-xs sm:text-sm text-gray-500 break-all">{companyEmail}</p>
              </div>
          </div>
          <div className="text-right flex-shrink-0">
              <h2 className="text-3xl sm:text-4xl font-bold uppercase text-blue-600">Invoice</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Invoice no: {quoteNumber}</p>
              <p className="text-xs sm:text-sm text-gray-600">{format(issueDate, 'dd MMMM yyyy')}</p>
          </div>
      </header>

      <section className="mt-8 mb-12 flex flex-col sm:flex-row justify-between gap-8">
          <div className="mb-2">
              <h3 className="text-sm font-semibold uppercase text-gray-500">Invoice to:</h3>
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

      <section className="flex-grow">
          <div className="w-full overflow-x-auto">
              <Table>
                  <TableHeader>
                      <TableRow className="bg-blue-600 hover:bg-blue-600">
                          <TableHead className="text-white font-semibold uppercase text-xs sm:text-sm w-12">No</TableHead>
                          <TableHead className="text-white font-semibold uppercase text-xs sm:text-sm w-2/4">Description</TableHead>
                          <TableHead className="text-white font-semibold uppercase text-xs sm:text-sm text-right">Qty</TableHead>
                          <TableHead className="text-white font-semibold uppercase text-xs sm:text-sm text-right">Price</TableHead>
                          <TableHead className="text-white font-semibold uppercase text-xs sm:text-sm text-right">Total</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {itemsToRender.map((item, index) => (
                          <TableRow key={item.id} className="border-b border-gray-200">
                              <TableCell className="py-3 text-xs sm:text-sm text-gray-700">{index + 1 + (lineItemsChunk ? (currentPage! - 1) * 10 : 0)}</TableCell>
                              <TableCell className="font-medium py-3 text-xs sm:text-sm text-gray-800">{item.description || "Item Description"}</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{item.quantity}</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{formatCurrency(item.unitPrice, currency)}</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(item.quantity * item.unitPrice, currency)}</TableCell>
                          </TableRow>
                      ))}
                      {itemsToRender.length === 0 && (
                          <TableRow className="border-b border-gray-200">
                              <TableCell className="py-3 text-xs sm:text-sm text-gray-700">1</TableCell>
                              <TableCell className="font-medium py-3 text-xs sm:text-sm text-gray-800">Sample Item</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">1</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm text-gray-700">{formatCurrency(0, currency)}</TableCell>
                              <TableCell className="text-right py-3 text-xs sm:text-sm font-semibold text-gray-800">{formatCurrency(0, currency)}</TableCell>
                          </TableRow>
                      )}
                  </TableBody>
              </Table>
          </div>
      </section>
      
      {showTotals && (
        <section className="mt-8 flex flex-col md:flex-row justify-between">
            <div className="flex-1 mb-8 md:mb-0">
                <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Payment Method:</h4>
                <div className="text-xs sm:text-sm text-gray-700 font-bold">
                    {renderPaymentDetails()}
                </div>
                <div className="mt-4">
                    <h4 className="text-sm font-bold uppercase text-gray-500 mb-2">Terms and Conditions:</h4>
                    <p className="text-xs text-gray-600 whitespace-pre-wrap font-bold">{notes || "Thank you for your business. All payments are due within 30 days."}</p>
                </div>
            </div>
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
        </section>
      )}

      <footer className="mt-auto pt-6 border-t-2 border-gray-200 text-center text-xs text-gray-500">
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
