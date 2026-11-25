import { Film } from "lucide-react";

interface PosterPlaceholderProps {
    title?: string;
}

export const PosterPlaceholder = ({ title }: PosterPlaceholderProps) => {
    return (
        <div className="w-full h-full bg-gradient-to-b from-slate-800 via-slate-800/95 to-slate-900 flex flex-col items-center justify-center p-4 text-center gap-2.5">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <Film className="w-6 h-6 text-red-400" />
            </div>

            {title && (
                <span className="text-sm font-semibold text-slate-100 line-clamp-3 leading-snug">
                    {title}
                </span>
            )}
        </div>
    );
};