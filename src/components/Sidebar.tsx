import type { HistoryItem } from "../types"

interface SidebarProps {
    items: HistoryItem[];
}

export default function Sidebar({
    items
}: SidebarProps) {
    return (
        <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70 h-full">
            <div className="flex flex-row justify-between items-center mb-3">
                <h2 className="font-bold text-sky-900 text-lg"
                >بایگانی نامه‌ها
                </h2>
                <button className="text-sm text-rose-400 hover:text-rose-500 transition-colors">
                    پاک کردن
                </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
                {items.length === 0 ? (
                    <p className="text-sky-400/60 text-sm text-center py-4">هنوز درخواستی ارسال نشده</p>
                ) : (
                    items.map((item) => (
                        <div
                            className="bg-white/30 backdrop-blur-sm rounded-xl p-3 border border-white/60 hover:bg-white/50 transition"
                            key={item.id}
                        >
                            <div className="flex items-center gap-2">
                                <span className={`font-mono font-bold text-sm px-2 py-0.5 rounded-full ${
                                    item.method === 'GET' ? 'bg-emerald-400/30 text-emerald-700' :
                                    item.method === 'POST' ? 'bg-blue-400/30 text-blue-700' :
                                    item.method === 'PUT' ? 'bg-amber-400/30 text-amber-700' :
                                    'bg-rose-400/30 text-rose-700'
                                }`}>
                                    {item.method}
                                </span>
                                <span className="text-sm text-sky-800 truncate flex-1">{item.url}</span>
                            </div>
                            <p className="text-xs text-sky-400/80 mt-1">{item.timestamp}</p>
                        </div>
                    ))
                )}
            </div>
            {/* بخش کلکسیون (در صورت نیاز) */}
            <div className="mt-4 pt-4 border-t border-white/40">
                <h2 className="font-bold text-sky-900 text-lg">کلکسیون</h2>
                <div className="text-sky-400/60 text-sm text-center py-2">در حال توسعه...</div>
            </div>
        </div>
    );
}