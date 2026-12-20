import React, { useEffect, useRef, useState } from 'react';

import { Label } from '@renderer/components/ui/label';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@renderer/components/ui/tooltip';
import { cn } from '@renderer/lib/utils';
import { Check, ChevronDown, Info } from 'lucide-react';

// --- Provider SVG Icons (real brand logos from Simple Icons, monochrome currentColor) ---

/** Anthropic — official "A" lettermark (Simple Icons) */
const AnthropicIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.304 3.541h-3.672l6.696 16.918H24Zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541Zm-.371 10.223 2.291-5.946 2.292 5.946Z" />
  </svg>
);

/** OpenAI — official hexagonal knot logo (Simple Icons) */
const OpenAIIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.998 5.998 0 0 0-3.992 2.9 6.042 6.042 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365 2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.612-1.5z" />
  </svg>
);

/** Google Gemini — official sparkle/star mark (Simple Icons) */
const GoogleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" />
  </svg>
);

/** AWS — official logo (Simple Icons) */
const AwsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M7.164 11.339c0 .29.032.526.086.697a4.44 4.44 0 0 0 .248.579c.04.064.054.129.054.182 0 .078-.049.157-.157.236l-.52.347a.395.395 0 0 1-.213.075c-.083 0-.167-.04-.248-.114a2.6 2.6 0 0 1-.294-.383 6 6 0 0 1-.253-.481c-.64.754-1.443 1.13-2.41 1.13-.689 0-1.236-.196-1.638-.588-.402-.393-.607-.916-.607-1.57 0-.695.244-1.258.743-1.685.498-.428 1.162-.642 2.005-.642.278 0 .564.021.866.059.302.038.614.1.943.17v-.598c0-.622-.131-1.058-.383-1.316-.258-.258-.694-.383-1.316-.383-.282 0-.573.033-.871.104-.299.07-.588.157-.866.268a2.3 2.3 0 0 1-.282.104.5.5 0 0 1-.118.021c-.104 0-.157-.075-.157-.232v-.405c0-.12.016-.21.054-.263a.57.57 0 0 1 .213-.157 4.4 4.4 0 0 1 1.005-.36A4.7 4.7 0 0 1 4.97 5.67c.88 0 1.525.2 1.939.6.41.401.619.966.619 1.757v2.47zm-3.33 1.242c.27 0 .549-.049.843-.147.294-.098.556-.28.775-.53.131-.157.23-.332.287-.535a2.7 2.7 0 0 0 .098-.756V10.3a6.6 6.6 0 0 0-.755-.124 6.2 6.2 0 0 0-.77-.05c-.549 0-.95.107-1.214.33-.263.222-.39.534-.39.94 0 .38.098.663.302.856.196.2.484.296.861.296zm6.59.893c-.134 0-.223-.021-.278-.07-.054-.044-.102-.147-.14-.288L8.15 6.076a1.3 1.3 0 0 1-.059-.36c0-.144.07-.222.213-.222h.81c.139 0 .236.021.282.07.055.044.098.148.134.289l1.279 5.042 1.187-5.042c.032-.147.075-.245.13-.289a.5.5 0 0 1 .29-.07h.66c.14 0 .236.022.29.07.054.044.103.148.13.289l1.202 5.103 1.316-5.103c.037-.147.083-.245.135-.289a.47.47 0 0 1 .282-.07h.769c.144 0 .217.074.217.222 0 .044-.005.089-.016.14a1.4 1.4 0 0 1-.044.224l-1.899 7.037c-.037.147-.086.244-.14.288a.46.46 0 0 1-.278.07h-.71c-.14 0-.236-.021-.29-.069-.054-.049-.103-.148-.13-.29l-1.18-4.908-1.17 4.903c-.031.147-.075.245-.13.29-.054.048-.156.069-.29.069zm10.534.263c-.425 0-.85-.05-1.266-.147-.416-.098-.74-.2-.966-.315-.14-.07-.236-.147-.271-.217a.56.56 0 0 1-.055-.236v-.422c0-.157.06-.232.167-.232a.4.4 0 0 1 .131.021c.044.016.11.049.182.08.248.112.52.2.807.262.294.062.58.093.876.093.464 0 .824-.082 1.073-.246.249-.164.378-.402.378-.706 0-.208-.065-.383-.2-.53-.134-.147-.389-.278-.755-.402l-1.085-.338c-.546-.173-.95-.428-1.2-.766a1.83 1.83 0 0 1-.383-1.13c0-.326.07-.614.213-.866a1.5 1.5 0 0 1 .579-.598 2.6 2.6 0 0 1 .833-.36c.31-.08.64-.118.985-.118.172 0 .352.01.526.032.18.027.345.059.509.098.157.044.307.089.449.14.14.054.249.108.326.165a.7.7 0 0 1 .226.236c.044.075.065.17.065.289v.39c0 .157-.059.236-.167.236a.75.75 0 0 1-.275-.086 3.3 3.3 0 0 0-1.39-.287c-.42 0-.753.066-.978.204-.226.136-.342.347-.342.642 0 .213.071.393.217.539.147.147.42.294.81.422l1.063.338c.54.173.931.415 1.166.727.236.311.35.669.35 1.063 0 .336-.069.642-.2.907a2 2 0 0 1-.573.689c-.248.196-.543.342-.886.441-.35.104-.725.157-1.127.157z" />
  </svg>
);

/** Local — server rack icon */
const LocalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="3" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    <rect x="3" y="14" width="18" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="7" cy="6.5" r="1" fill="currentColor" />
    <circle cx="7" cy="17.5" r="1" fill="currentColor" />
    <line
      x1="10.5"
      y1="6.5"
      x2="17.5"
      y2="6.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line
      x1="10.5"
      y1="17.5"
      x2="17.5"
      y2="17.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

// --- Provider definitions ---

interface ProviderDef {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  comingSoon: boolean;
}

const PROVIDERS: ProviderDef[] = [
  { id: 'anthropic', label: 'Anthropic', icon: AnthropicIcon, comingSoon: false },
  { id: 'bedrock', label: 'AWS Bedrock', icon: AwsIcon, comingSoon: false },
  { id: 'openai', label: 'OpenAI', icon: OpenAIIcon, comingSoon: true },
  { id: 'google', label: 'Google', icon: GoogleIcon, comingSoon: true },
  { id: 'local', label: 'Local', icon: LocalIcon, comingSoon: true },
];

// --- Model options ---

const MODEL_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'opus', label: 'Opus 4.6' },
  { value: 'sonnet', label: 'Sonnet 4.6' },
  { value: 'haiku', label: 'Haiku 4.5' },
] as const;

/**
 * Computes the effective model string for team provisioning.
 * By default adds [1m] suffix for 1M context (Opus/Sonnet).
 * When limitContext=true, returns base model without [1m] (200K context).
 * Haiku does not support 1M — always returned as-is.
 */
export function computeEffectiveTeamModel(
  selectedModel: string,
  limitContext: boolean
): string | undefined {
  const base = selectedModel || undefined;
  if (limitContext) return base;
  if (base === 'haiku') return base;
  return base ? `${base}[1m]` : 'opus[1m]';
}

export interface TeamModelSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
  provider?: string;
  onProviderChange?: (provider: string) => void;
  id?: string;
}

export const TeamModelSelector: React.FC<TeamModelSelectorProps> = ({
  value,
  onValueChange,
  provider = 'anthropic',
  onProviderChange,
  id,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeProvider = PROVIDERS.find((p) => p.id === provider) ?? PROVIDERS[0];

  // Close dropdown on click outside
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent): void => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);

  const ProviderIcon = activeProvider.icon;

  return (
    <div className="mb-5">
      <Label htmlFor={id} className="label-optional mb-1.5 block">
        Model (optional)
      </Label>
      <div ref={containerRef} className="relative inline-block">
        <div className="inline-flex rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5">
          {/* Provider button */}
          <button
            type="button"
            className={cn(
              'flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 text-xs font-medium transition-colors',
              'mr-0.5 border-r border-[var(--color-border)] pr-2.5',
              dropdownOpen
                ? 'bg-[var(--color-surface-raised)] text-[var(--color-text)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
            )}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <ProviderIcon className="size-3.5" />
            <span>{activeProvider.label}</span>
            <ChevronDown
              className={cn(
                'size-3 transition-transform duration-200',
                dropdownOpen && 'rotate-180'
              )}
            />
          </button>

          {/* Model pills */}
          {MODEL_OPTIONS.map((opt) => (
            <button
              key={opt.value || '__default__'}
              type="button"
              id={opt.value === value ? id : undefined}
              className={cn(
                'flex items-center gap-1 rounded-[3px] px-3 py-1 text-xs font-medium transition-colors',
                value === opt.value
                  ? 'bg-[var(--color-surface-raised)] text-[var(--color-text)] shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
              )}
              onClick={() => onValueChange(opt.value)}
            >
              {opt.label}
              {opt.value === '' && (
                <TooltipProvider delayDuration={200}>
                  <Tooltip>
                    <TooltipTrigger asChild onClick={(e: React.MouseEvent) => e.stopPropagation()}>
                      <Info className="size-3 opacity-40 transition-opacity hover:opacity-70" />
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[240px] text-xs">
                      Default model from Claude CLI (/model).
                      <br />
                      Currently Sonnet 4.6, but may change with CLI updates.
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </button>
          ))}
        </div>

        {/* Provider dropdown */}
        {dropdownOpen && (
          <div
            className="absolute bottom-full left-0 z-50 mb-1 min-w-[220px] overflow-hidden rounded-md border py-1 shadow-xl shadow-black/20"
            style={{
              backgroundColor: 'var(--color-surface-raised)',
              borderColor: 'var(--color-border-subtle)',
            }}
          >
            {PROVIDERS.map((provider, index) => {
              const Icon = provider.icon;
              const isActive = provider.id === activeProvider.id;
              const isFirst = index === 0;
              const prevWasActive = index > 0 && !PROVIDERS[index - 1].comingSoon;

              return (
                <React.Fragment key={provider.id}>
                  {prevWasActive && !isFirst && (
                    <div
                      className="mx-2 my-1 border-t"
                      style={{ borderColor: 'var(--color-border-subtle)' }}
                    />
                  )}
                  <button
                    type="button"
                    disabled={provider.comingSoon}
                    onClick={() => {
                      if (!provider.comingSoon) {
                        onProviderChange?.(provider.id);
                        setDropdownOpen(false);
                      }
                    }}
                    className={cn(
                      'flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs transition-colors duration-100',
                      isActive && 'bg-indigo-500/10 text-indigo-400',
                      provider.comingSoon && 'cursor-not-allowed opacity-40',
                      !isActive && !provider.comingSoon && 'hover:bg-white/5'
                    )}
                    style={
                      !isActive && !provider.comingSoon
                        ? { color: 'var(--color-text-secondary)' }
                        : undefined
                    }
                  >
                    <Icon className="size-3.5 shrink-0" />
                    <span className="flex-1">{provider.label}</span>
                    {provider.comingSoon && (
                      <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-[var(--color-text-muted)]">
                        Coming Soon
                      </span>
                    )}
                    {isActive && <Check className="size-3.5 shrink-0" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
