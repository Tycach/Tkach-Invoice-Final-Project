
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Loader2 } from "lucide-react";
import {
  saveDraft,
  type SaveDraftInput,
} from "@/ai/flows/intelligent-draft-saving";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getInitialState, useQuoteStore } from "@/store/quote-store";
import type { QuoteState } from "@/lib/types";
import { debounce } from "@/lib/debounce";
import QuoteForm from "@/components/quote-form";
import QuotePreview, { PAGE_MARGIN, PAGE_WIDTH } from "@/components/quote-preview";

const LOCAL_STORAGE_KEY = "quoteCraftDraft";

type ViewMode = "form" | "preview";

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("form");
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const { toast } = useToast();
  const previewRef = useRef<HTMLDivElement>(null);

  const state = useQuoteStore();
  const { setQuoteState, resetToInitial } = state;
  
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      document.body.classList.add('dark-mode-bg');
      document.body.classList.remove('light-mode-bg');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark-mode-bg');
      document.body.classList.add('light-mode-bg');
    }
  }, [isDarkMode]);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedDraft = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedDraft) {
        const parsedDraft = JSON.parse(savedDraft);
        // Convert date strings back to Date objects
        parsedDraft.issueDate = new Date(parsedDraft.issueDate);
        parsedDraft.validityDate = new Date(parsedDraft.validityDate);
        setQuoteState(parsedDraft);
        toast({
          title: "Draft Restored",
          description: "Your previously saved draft has been loaded.",
        });
      }
    } catch (error) {
      console.error("Failed to load draft from local storage", error);
    }
  }, [setQuoteState, toast]);

  const handleSaveDraft = useCallback(
    async (currentState: QuoteState) => {
      const saveToLocalStorage = () => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(currentState));
        toast({
          title: "Draft Saved!",
          description: "Your quote has been saved locally.",
        });
      };

      if (!navigator.onLine) {
        saveToLocalStorage();
        return;
      }
      
      try {
        const draftInput: SaveDraftInput = {
          companyName: currentState.companyName,
          companyAddress: currentState.companyAddress,
          companyEmail: currentState.companyEmail,
          companyPhone: currentState.companyPhone,
          clientName: currentState.clientName,
          clientCompany: currentState.clientCompany,
          clientAddress: currentState.clientAddress,
          clientEmail: currentState.clientEmail,
          clientPhone: currentState.clientPhone,
          quoteNumber: currentState.quoteNumber,
          issueDate: currentState.issueDate.toISOString(),
          validityDate: currentState.validityDate.toISOString(),
          notes: currentState.notes,
          lineItems: currentState.lineItems.map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        };

        const result = await saveDraft(draftInput);

        if (result.shouldSave) {
          localStorage.setItem(
            LOCAL_STORAGE_KEY,
            JSON.stringify(currentState)
          );
          toast({
            title: "Draft Saved!",
            description: "Your quote has been saved automatically.",
            action: (
              <span className="material-symbols-outlined text-yellow-400">
                sparkle
              </span>
            ),
          });
        }
      } catch (error) {
        console.error("AI draft save failed, saving locally:", error);
        saveToLocalStorage();
      }
    },
    [toast]
  );

  const debouncedSave = useMemo(
    () => debounce(handleSaveDraft, 2500),
    [handleSaveDraft]
  );

  useEffect(() => {
    const unsubscribe = useQuoteStore.subscribe((currentState) => {
      if (viewMode === 'form') {
        debouncedSave(currentState);
      }
    });
    return unsubscribe;
  }, [debouncedSave, viewMode]);

  const handleExportPdf = async () => {
    if (!previewRef.current) return;
    setIsPrinting(true);
    setPdfDownloaded(false);

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const itemsPerPage = 10; // Adjust as needed
      const lineItems = state.lineItems.length > 0 ? state.lineItems : [
        { id: 'sample', description: 'Sample Item', quantity: 1, unitPrice: 0 }
      ];
      const numPages = Math.ceil(lineItems.length / itemsPerPage);

      for (let i = 0; i < numPages; i++) {
        const itemStartIndex = i * itemsPerPage;
        const itemEndIndex = itemStartIndex + itemsPerPage;
        const pageItems = lineItems.slice(itemStartIndex, itemEndIndex);
        const isLastPage = i === numPages - 1;

        // Temporarily render a single page for capturing
        const pageElement = document.createElement('div');
        pageElement.style.width = `${PAGE_WIDTH}px`;
        document.body.appendChild(pageElement);
        
        const root = require('react-dom/client').createRoot(pageElement);
        await new Promise<void>((resolve) => {
          root.render(
            <QuotePreview 
              lineItemsChunk={pageItems} 
              isLastPage={isLastPage}
              currentPage={i + 1}
              totalPages={numPages}
              ref={null} 
            />
          );
          setTimeout(resolve, 500); // Allow time for render
        });


        const canvas = await html2canvas(pageElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
          width: PAGE_WIDTH,
          height: pageElement.scrollHeight,
        });

        root.unmount();
        document.body.removeChild(pageElement);
        
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = imgProps.width;
        const imgHeight = imgProps.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const newWidth = imgWidth * ratio;
        const newHeight = imgHeight * ratio;
        const x = (pdfWidth - newWidth) / 2;
        const y = 0;
  
        if (i > 0) {
          pdf.addPage();
        }
        pdf.addImage(imgData, 'JPEG', x, y, newWidth, newHeight, undefined, 'FAST');
      }

      pdf.save(`Quote-${state.quoteNumber}.pdf`);
  
      toast({
        title: "Export Successful",
        description: "Your quote has been exported as a PDF.",
      });
      setPdfDownloaded(true);
    } catch (error) {
      console.error("Error exporting PDF:", error);
      toast({
        variant: "destructive",
        title: "Export Failed",
        description: "There was an error while exporting your quote.",
      });
    } finally {
      setIsPrinting(false);
    }
  };


  const handleNewQuote = () => {
    resetToInitial();
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setViewMode("form");
    setPdfDownloaded(false);
    toast({
      title: "New Quote Started",
      description: "The form has been reset.",
    });
  };

  const handleToggleView = () => {
    setViewMode(prev => {
      const newMode = prev === 'form' ? 'preview' : 'form';
      if (newMode === 'form') {
        setPdfDownloaded(false);
      }
      return newMode;
    });
  };

  const handleInstallClick = () => {
    if (!installPrompt) {
      return;
    }
    installPrompt.prompt();
    installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted the install prompt");
      } else {
        console.log("User dismissed the install prompt");
      }
      setInstallPrompt(null);
    });
  };

  if (!isClient) {
    return (
      <div className="flex h-screen w-full items-center justify-center dark:bg-background-dark bg-background-light">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <header className="flex items-center dark:bg-background-dark/80 bg-background-light/80 backdrop-blur-sm p-4 pb-3 justify-between sticky top-0 z-10 border-b dark:border-border-color border-border-color-light">
        <div className="flex size-12 shrink-0 items-center dark:text-primary text-primary-light">
          <button onClick={viewMode === 'form' ? handleNewQuote : handleToggleView}>
            <span className="material-symbols-outlined text-3xl">
              {viewMode === 'form' ? 'add_circle' : 'arrow_back_ios_new'}
            </span>
          </button>
        </div>
        <h1 className="dark:text-primary text-primary-light font-display text-lg font-bold uppercase tracking-widest flex-1 text-center">
          {viewMode === 'form' ? 'Quotation Editor' : 'Quotation Preview'}
        </h1>
        <div className="flex w-12 items-center justify-end">
          <button
            className="flex items-center justify-center size-8 rounded-full dark:bg-primary/10 bg-primary-light/10 dark:text-primary text-primary-light"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            <span className="material-symbols-outlined text-xl dark:hidden">
              dark_mode
            </span>
            <span className="material-symbols-outlined text-xl hidden dark:inline">
              light_mode
            </span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 lg:p-8 pb-32">
        {viewMode === 'form' ? (
          <div className="max-w-4xl mx-auto">
            <QuoteForm />
          </div>
        ) : (
          <div className="flex justify-center">
            <QuotePreview ref={previewRef} />
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 dark:bg-background-dark/80 bg-background-light/80 backdrop-blur-sm p-4 border-t dark:border-border-color border-border-color-light">
        <div className="flex flex-col gap-3">
          {viewMode === 'form' ? (
              <button
                onClick={handleToggleView}
                className="w-full dark:bg-primary bg-primary-light dark:text-background-dark text-white font-display font-bold text-base h-14 rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest dark:shadow-glow shadow-glow-light dark:hover:bg-primary/90 hover:bg-primary-light/90 transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-outlined">visibility</span>
                Preview & Export
              </button>
          ) : (
            <div className="flex flex-col gap-3">
              <button
                onClick={handleExportPdf}
                disabled={isPrinting}
                className="w-full dark:bg-primary bg-primary-light dark:text-background-dark text-white font-display font-bold text-base h-14 rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest dark:shadow-glow shadow-glow-light dark:hover:bg-primary/90 hover:bg-primary-light/90 transition-all active:scale-[0.98]"
              >
                {isPrinting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                    {pdfDownloaded ? 'Download Again' : 'Download PDF'}
                  </>
                )}
              </button>
            </div>
          )}
          {installPrompt && (
            <button
              onClick={handleInstallClick}
              className="w-full bg-secondary text-secondary-foreground font-display font-bold text-base h-14 rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest hover:bg-secondary/90 transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined">download</span>
              Install App
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
