import { cn } from '@/lib/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

export function Input({ label, error, disabled, className, ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-1 w-full">
            {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
            <input
                disabled={disabled}
                className={cn(
                    'px-3 py-2 rounded-lg border text-sm transition-colors outline-none',
                    'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                    error
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                        : 'border-gray-300',
                    disabled && 'opacity-50 cursor-not-allowed bg-gray-100',
                    className
                )}
                {...props}
            />
            {error && <span className="text-sm text-red-500">{error}</span>}
        </div>
    )
}
