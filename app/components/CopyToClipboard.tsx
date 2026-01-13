"use client";

import Image from "next/image";
import { useState } from "react";

export default function CopyToClipboard({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  return (
    <>
      {copied ? (
        <button>
          <Image
            alt="successful copy"
            src="/tick-double.svg"
            width={800}
            height={800}
            className="w-[24px] h-auto"
          />
        </button>
      ) : (
        <button
          onClick={() => {
            handleCopy();
          }}
        >
          <Image
            alt="copy"
            src="copy-2.svg"
            width={800}
            height={800}
            className="w-[24px] h-auto cursor-pointer hover:scale-[1.02] transition-transform duration-200"
          />
        </button>
      )}
    </>
  );
}
