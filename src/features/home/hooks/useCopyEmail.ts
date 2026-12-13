"use client";

import { useEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { EMAIL } from "@/features/home/data/data";

export const useCopyEmail = (onCopied?: () => void) => {
  const [copied, setCopied] = useState(false);

  const timeoutRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      await copyText(EMAIL);
    } catch {
      return;
    }

    if (!mountedRef.current) return;

    setCopied(true);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 2200);

    onCopied?.();
  };

  return {
    copied,
    copyEmail,
  };
};
