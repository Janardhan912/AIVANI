"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

type Props = {
  content: string;
  className?: string;
};

export function MarkdownRenderer({ content, className }: Props) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={{
          h1: (props) => (
            <h1 className="text-2xl font-semibold mb-2" {...props} />
          ),
          h2: (props) => (
            <h2 className="text-xl font-semibold mb-2" {...props} />
          ),
          p: (props) => <p className="mb-2 leading-relaxed" {...props} />,
          li: (props) => <li className="ml-4 list-disc" {...props} />
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

