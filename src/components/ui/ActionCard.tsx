import type { ReactNode } from 'react';

interface ActionCardProps {
    title: string;
    icon: ReactNode;
    subtitle?: string;
    onClick?: () => void;
    variant?: 'default' | 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
}

export const ActionCard = ({
    title,
    icon,
    subtitle,
    onClick,
    variant = 'default',
    disabled = false
}: ActionCardProps) => {

    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return 'border-primary-200 bg-gradient-to-br from-white to-primary-50 hover:border-primary-300';
            case 'danger':
                return 'border-red-200 bg-red-50 hover:border-red-300';
            default:
                return 'border-slate-200 bg-white hover:border-primary-200';
        }
    };

    const getIconStyles = () => {
        switch (variant) {
            case 'primary':
                return 'bg-primary-100 text-primary-600 group-hover:bg-primary-600 group-hover:text-white';
            case 'danger':
                return 'bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white';
            default:
                return 'bg-slate-100 text-primary-600 group-hover:bg-primary-600 group-hover:text-white';
        }
    };

    return (
        <button
            className={`
        group relative flex flex-col items-center justify-center w-full min-h-[180px] p-6 text-center
        rounded-2xl border shadow-sm transition-all duration-300 ease-out
        hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        ${getVariantStyles()}
        ${disabled ? 'opacity-60 cursor-not-allowed grayscale' : 'cursor-pointer'}
      `}
            onClick={onClick}
            disabled={disabled}
            tabIndex={0}
        >
            <div className={`
        mb-4 p-3 rounded-full transition-all duration-300 transform group-hover:scale-110
        ${getIconStyles()}
      `}>
                {icon}
            </div>

            <div className="flex flex-col items-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-1 group-hover:text-primary-700 transition-colors">
                    {title}
                </h3>
                {subtitle && (
                    <span className="text-sm text-slate-500 font-medium">
                        {subtitle}
                    </span>
                )}
            </div>
        </button>
    );
};
