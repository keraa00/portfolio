'use client';

import { useEffect, useRef, useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';

type Props = {
  value: string;
  /** What the button says before it's pressed. Defaults to the value itself. */
  children?: React.ReactNode;
  /** Read by screen readers, e.g. "Copy email address". */
  label: string;
  className?: string;
};

/** Copies `value` and confirms in place. Falls back to selecting the text if the clipboard is refused. */
export default function CopyButton({ value, children, label, className = '' }: Props) {
  const [copied, setCopied] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const node = textRef.current;
      if (!node) return;
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };

  return (
    <button type="button" onClick={copy} aria-label={label} className={`group/copy ${className}`}>
      <span ref={textRef} className="select-all">
        {children ?? value}
      </span>
      <span aria-hidden="true" className="relative grid size-4 place-items-center">
        <LuCopy
          className={`absolute size-4 transition-all duration-300 ${copied ? 'scale-50 opacity-0' : 'opacity-70 group-hover/copy:opacity-100'}`}
        />
        <LuCheck
          className={`absolute size-4 text-paid transition-all duration-300 ${copied ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
        />
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}
