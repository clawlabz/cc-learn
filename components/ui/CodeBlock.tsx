"use client";

import { codeToHtml } from "shiki";
import { useEffect, useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({
  code,
  language = "typescript",
  filename,
}: CodeBlockProps) {
  const [html, setHtml] = useState<string>("");

  useEffect(() => {
    async function highlight() {
      const highlighted = await codeToHtml(code, {
        lang: language,
        theme: "github-dark",
      });
      setHtml(highlighted);
    }
    highlight();
  }, [code, language]);

  return (
    <div className="bg-card rounded-lg overflow-hidden">
      {filename && (
        <div className="bg-bg-secondary border-b border-border px-4 py-2 text-sm text-text-secondary font-mono">
          {filename}
        </div>
      )}
      <div
        className="p-4 overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
