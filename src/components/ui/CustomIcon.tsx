

interface CustomIconProps {
    name: string;
    size?: number;
    className?: string;
}

export const CustomIcon = ({ name, size = 22, className = '' }: CustomIconProps) => {
    const commonProps = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "rgba(255,255,255,.92)",
        strokeWidth: 2,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        className
    };

    switch (name) {
        case 'barcode':
            return (
                <svg {...commonProps}>
                    <path d="M4 6v12" /><path d="M7 6v12" /><path d="M10 6v12" />
                    <path d="M14 6v12" /><path d="M17 6v12" /><path d="M20 6v12" />
                </svg>
            );
        case 'edit':
            return (
                <svg {...commonProps}>
                    <path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
                </svg>
            );
        case 'money':
            return (
                <svg {...commonProps}>
                    <rect x="3" y="6" width="18" height="12" rx="2" /><path d="M7 12h.01" /><path d="M17 12h.01" /><path d="M12 10a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
            );
        case 'down':
            return (
                <svg {...commonProps}>
                    <path d="M12 5v14" /><path d="M19 12l-7 7-7-7" />
                </svg>
            );
        case 'up':
            return (
                <svg {...commonProps}>
                    <path d="M12 19V5" /><path d="M5 12l7-7 7 7" />
                </svg>
            );
        case 'turn':
            return (
                <svg {...commonProps}>
                    <path d="M9 14l-4-4 4-4" /><path d="M5 10h8a6 6 0 016 6v4" />
                </svg>
            );
        case 'plus':
            return (
                <svg {...commonProps}>
                    <rect x="4" y="4" width="16" height="16" rx="3" /><path d="M12 8v8" /><path d="M8 12h8" />
                </svg>
            );
        case 'menu':
            return (
                <svg {...commonProps}>
                    <path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />
                </svg>
            );
        case 'gear':
            return (
                <svg {...commonProps}>
                    <path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />
                    <path d="M19.4 15a7.9 7.9 0 00.1-2l2-1.5-2-3.5-2.4 1a8 8 0 00-1.7-1l-.3-2.6H10l-.3 2.6a8 8 0 00-1.7 1l-2.4-1-2 3.5 2 1.5a7.9 7.9 0 00.1 2l-2 1.5 2 3.5 2.4-1a8 8 0 001.7 1l.3 2.6h4.8l.3-2.6a8 8 0 001.7-1l2.4 1 2-3.5-2-1.5z" />
                </svg>
            );
        case 'user':
            return (
                <svg {...commonProps}>
                    <path d="M20 21a8 8 0 10-16 0" /><path d="M12 11a4 4 0 100-8 4 4 0 000 8z" />
                </svg>
            );
        case 'cart':
            return (
                <svg {...commonProps}>
                    <path d="M6 6h15l-1.5 8h-12z" /><path d="M6 6l-2-2" /><path d="M9 20a1 1 0 100-2 1 1 0 000 2z" /><path d="M18 20a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
            );
        default:
            return (
                <svg {...commonProps}>
                    <path d="M12 3v18" /><path d="M3 12h18" />
                </svg>
            );
    }
};
