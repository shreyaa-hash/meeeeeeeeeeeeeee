import {
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  Cpu,
  Database,
  FileScan,
  KeyRound,
  MessageSquareText,
  Network,
  PlugZap,
  Radio,
  ScanEye,
  Sparkles,
  Webhook,
} from 'lucide-react';
import type { SkillLogoKey } from '../../data/skills';

interface SkillLogoProps {
  logo: SkillLogoKey;
  className?: string;
}

/**
 * Renders accurate monochrome brand marks for recognized technologies
 * and clean technical icons for conceptual/domain capabilities.
 */
export function SkillLogo({ logo, className }: SkillLogoProps) {
  const iconClass = className ? `rn-skill-icon ${className}` : 'rn-skill-icon';

  switch (logo) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.031v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.046 1.046 0 1 1 0 2.092 1.046 1.046 0 0 1 0-2.092z" />
          <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.031v2.867s.109 3.42-3.35 3.42H9.45s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.046 1.046 0 1 1 0-2.092 1.046 1.046 0 0 1 0 2.092z" />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M8.85 18.43s-.92.53.65.72c1.9.22 2.87.19 4.97-.21 0 0 .55.34 1.32.64-4.7 2.02-10.63-.12-6.94-1.15zm-.57-2.63s-1.03.76.54.92c2.03.21 3.63.23 6.4-.3 0 0 .38.39.99.6-5.67 1.66-11.98.13-7.93-1.22zm4.64-4.42c1.15 1.32-.3 2.51-.3 2.51s2.92-1.51 1.58-3.4c-1.25-1.76-2.21-2.63 2.98-5.64 0 0-8.14 2.03-4.26 6.53zm4.83 9.08s.68.56-.75.99c-2.71.82-11.29 1.07-13.67.03-.85-.37.75-.89 1.25-.99.53-.11.83-.09.83-.09-.96-.68-6.18 1.33-2.65 1.9 9.61 1.56 17.52-.7 14.99-1.84zm-8.46-7.35s-4.35 1.03-1.54 1.41c1.19.16 3.55.12 5.75-.06 1.8-.15 3.61-.47 3.61-.47s-.63.27-1.09.59c-4.41 1.16-12.92.62-10.47-.56 2.07-1 3.74-.91 3.74-.91zm7.78 4.46c4.48-2.33 2.41-4.57.96-4.27-.35.07-.51.14-.51.14s.13-.21.38-.3c2.85-1 5.04 2.96-.92 4.53 0 0 .07-.06.09-.1zM13.5 0s2.48 2.48-2.35 6.3c-3.87 3.06-.88 4.8-.01 6.79-2.25-2.03-3.9-3.82-2.79-5.48C9.97 5.16 14.48 4 13.5 0zm-4.12 22.84c4.3.28 10.9-.15 11.06-2.18 0 0-.3.77-3.55 1.38-3.66.69-8.18.61-10.86.17 0 0 .55.45 3.35.63z" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M3 3h18v18H3V3zm11.4 14.6c.42.68.96 1.18 1.93 1.18.81 0 1.33-.4 1.33-.96 0-.67-.53-.91-1.42-1.3l-.49-.21c-1.41-.6-2.35-1.35-2.35-2.94 0-1.46 1.11-2.58 2.85-2.58 1.24 0 2.13.43 2.77 1.56l-1.52.97c-.33-.6-.69-.84-1.25-.84-.57 0-.93.36-.93.84 0 .59.36.82 1.2 1.19l.49.21c1.66.71 2.6 1.44 2.6 3.07 0 1.76-1.38 2.72-3.23 2.72-1.81 0-2.98-.86-3.55-1.99l1.57-.92zm-6.13.15c.29.52.56.96 1.2.96.61 0 1-.24 1-1.17V11.2h1.86v6.37c0 1.93-1.13 2.81-2.78 2.81-1.49 0-2.36-.77-2.8-1.7l1.52-.93z" />
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M3 3h18v18H3V3zm10.7 10.6v-1.4H8.1v1.4h2v5.9h1.6v-5.9h2zm1.8 5.9c.7.36 1.53.54 2.45.54 1.67 0 2.73-.82 2.73-2.17 0-1.15-.69-1.74-2.08-2.28l-.48-.19c-.74-.29-1.08-.54-1.08-1.02 0-.44.36-.75.95-.75.56 0 1.04.22 1.45.64l.88-1.13c-.58-.53-1.35-.86-2.34-.86-1.56 0-2.61.87-2.61 2.13 0 1.15.69 1.74 1.98 2.24l.49.19c.78.3 1.16.57 1.16 1.09 0 .51-.44.83-1.14.83-.72 0-1.39-.28-1.92-.77l-.9 1.19c.15.14.3.24.46.32z" />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3zm14.4 5.98H8.87l.2 2.3h8.13l-.62 6.91L12 18.45l-4.58-1.26-.31-3.49h2.25l.16 1.78 2.48.67 2.48-.67.26-2.9H7.07L6.47 5.7h11.13l-.2 2.28z" />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3zm14.32 5.94l-.2 2.24H9.18l.2 2.16h7.54l-.56 6.23L12 19.77l-4.36-1.2-.3-3.36h2.24l.15 1.72 2.27.62 2.27-.62.24-2.54H7.22l-.59-6.45h10.69z" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98.99 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98.99 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 4L12 21L3 4l9 3 9-3z" />
          <path d="M12 7v7l3-2" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm-.6 16.5v-5.1H7.9L13 5.5v5.1h3.5l-5.1 7.9z" />
        </svg>
      );

    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 3h6" />
          <path d="M10 3v5.4L5.2 17.5A2.2 2.2 0 0 0 7.1 21h9.8a2.2 2.2 0 0 0 1.9-3.5L14 8.4V3" />
          <path d="M7.5 15.5h9" />
        </svg>
      );

    case 'spring-boot':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path d="M12 7.5v5" />
          <path d="M9 9.2a4.5 4.5 0 1 0 6 0" />
        </svg>
      );

    case 'mysql':
      return <Database className={iconClass} strokeWidth={1.75} aria-hidden="true" />;

    case 'mongodb':
    case 'mongodb-atlas':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M12.55 2.02c-.22-.28-.88-.28-1.1 0C9.42 4.62 6.5 8.33 6.5 12.64c0 3.74 2.26 6.56 4.78 7.83l.22 2.03h1l.22-2.03c2.52-1.27 4.78-4.09 4.78-7.83 0-4.31-2.92-8.02-4.95-10.62zm-.55 16.4V7.2c.78 1.54 1.66 3.51 1.66 5.56 0 2.38-.75 4.35-1.66 5.66z" />
        </svg>
      );

    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M15.2 6.5a4 4 0 1 0-6.4 0" />
          <path d="M6.1 13.4a4 4 0 1 0 3.2 5.9" />
          <path d="M14.7 19.3a4 4 0 1 0 3.2-5.9" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="10" r="2.2" />
          <path d="M6 8.2v7.6" />
          <path d="M6 8.2c0 3 12 0 12 1.8" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M17.58 2.13L9.9 9.14 5.26 5.6 3.2 6.62v10.76l2.06 1.02 4.64-3.54 7.68 7.01L21 20.23V3.77l-3.42-1.64zM17.4 16.4l-5.05-4.4 5.05-4.4v8.8z" />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M14.8 9.2l-5.6 5.6" />
          <path d="M10.5 8.5h4.5V13" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M12 3.5L22 20.5H2L12 3.5z" />
        </svg>
      );

    case 'render':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="currentColor" aria-hidden="true">
          <path d="M4 4h9.5a5.5 5.5 0 0 1 0 11H9v5H4V4zm5 4v3h4.5a1.5 1.5 0 0 0 0-3H9z" />
        </svg>
      );

    case 'ffmpeg':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6h5l-5 5h6l-6 7h6" />
          <path d="M13 6h7l-7 7h7l-7 5h7" />
        </svg>
      );

    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 9V4.5a1.5 1.5 0 0 1 2.7-.9L12 5.4l1.3-1.8A1.5 1.5 0 0 1 16 4.5V9" />
          <rect x="6" y="9" width="12" height="11" rx="5" />
          <circle cx="9.8" cy="13.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="13.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'raspberry-pi':
      return (
        <svg viewBox="0 0 24 24" className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 5c1-1.8 2.2-2.2 3-1 .8-1.2 2-.8 3 1" />
          <path d="M12 7c3.6 0 6.2 2.5 6.2 6.4 0 3.7-2.8 7.1-6.2 7.1S5.8 17.1 5.8 13.4C5.8 9.5 8.4 7 12 7z" />
          <circle cx="10" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="14" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="12" cy="15.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'sql':
      return <Database className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'rest-api':
      return <Webhook className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'jwt':
      return <KeyRound className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'ml':
      return <BrainCircuit className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'dl':
      return <Network className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'nlp':
      return <MessageSquareText className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'cv':
      return <ScanEye className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'ocr':
      return <FileScan className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'llm':
      return <Cpu className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'rag':
      return <BookOpenCheck className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'gen-ai':
      return <Sparkles className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'ai-integration':
      return <PlugZap className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'iot':
      return <Radio className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'data-analytics':
      return <BarChart3 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}
