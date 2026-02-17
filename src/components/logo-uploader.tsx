"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useQuoteStore } from "@/store/quote-store";
import { useToast } from "@/hooks/use-toast";

export function LogoUploader() {
  const { companyLogo, setLogo } = useQuoteStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          variant: "destructive",
          title: "File Too Large",
          description: "Please upload an image smaller than 2MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLogo(null);
  };
  
  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleLogoUpload}
        accept="image/png, image/jpeg"
        className="hidden"
      />
      <div
        className="flex items-center gap-4 min-h-14 justify-between rounded border border-dashed dark:border-border-color border-border-color-light p-3 cursor-pointer"
        onClick={handleContainerClick}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center rounded-sm dark:bg-primary/10 bg-primary-light/10 shrink-0 size-10 dark:text-primary text-primary-light">
            {companyLogo ? (
              <Image src={companyLogo} alt="Company Logo" width={40} height={40} className="rounded-sm object-contain" />
            ) : (
              <span className="material-symbols-outlined text-2xl">upload_file</span>
            )}
          </div>
          <p className="dark:text-zinc-200 text-text-light text-base font-normal leading-normal flex-1 truncate">
            {companyLogo ? 'Change Logo' : 'Upload Logo'}
          </p>
        </div>
        <div className="shrink-0 dark:text-primary text-primary-light">
          {companyLogo ? (
            <button
              onClick={handleRemoveLogo}
              className="flex items-center justify-center size-6 rounded-full bg-red-500/80 text-white"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          ) : (
            <span className="material-symbols-outlined text-2xl">chevron_right</span>
          )}
        </div>
      </div>
    </>
  );
}
