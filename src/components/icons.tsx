import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { children: ReactNode };
function Icon({ children, ...props }: IconProps) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{children}</svg>; }

export function MicIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" /></Icon>; }
export function ClockIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>; }
export function SparklesIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="m12 3-1.2 3.8L7 8l3.8 1.2L12 13l1.2-3.8L17 8l-3.8-1.2L12 3ZM19 13l-.7 2.3L16 16l2.3.7L19 19l.7-2.3L22 16l-2.3-.7L19 13ZM5 15l-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8L5 15Z" /></Icon>; }
export function ShieldCheckIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></Icon>; }
export function AudioWaveformIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4" /></Icon>; }
export function PauseIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M8 5v14M16 5v14" /></Icon>; }
export function PlayIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="m8 5 11 7-11 7V5Z" /></Icon>; }
export function RotateCcwIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></Icon>; }
export function ArrowUpIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M12 19V5M5 12l7-7 7 7" /></Icon>; }
export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>; }
export function LockKeyholeIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></Icon>; }
export function CheckIcon(props: SVGProps<SVGSVGElement>) { return <Icon {...props}><path d="m5 12 4.2 4.2L19 6.5" /></Icon>; }
