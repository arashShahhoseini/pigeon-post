import type { HeaderItem, ParamItem } from "../types";

interface KeyValueTableProps {
  title: string;
  buttonText: string;
  items: ParamItem[] | HeaderItem[];
  onAdd: () => void;
  onDelete: (item: any) => void;
  onUpdate: (item: any, text: string, box: 'key' | 'value') => void;
}

export default function KeyValueTable({
  title,
  buttonText,
  items,
  onAdd,
  onDelete,
  onUpdate
}: KeyValueTableProps) {
    return (
        <div className="w-full bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70">
            <div className="flex flex-row justify-between items-center mb-3">
                <h1 className="font-bold text-sky-900 text-lg flex-[6]">{title}</h1>
                <button 
                    className="flex-[2] bg-sky-400 hover:bg-sky-500 text-white font-medium px-5 py-1.5 rounded-full shadow-md shadow-sky-300/40 transition-all hover:scale-105 flex-1"
                    onClick={onAdd}
                >
                    {buttonText}
                </button>
            </div>

            {items.map((item) => (
                <div className="flex flex-row items-center gap-2 mt-2" key={item.id}>
                    <input
                        className="bg-white/30 backdrop-blur-sm text-sky-900 placeholder-sky-400/60 border border-white/60 rounded-xl px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition"
                        type="text"
                        placeholder="کلید"
                        onChange={(e) => onUpdate(item, e.target.value, "key")}
                        value={item.key}
                    />
                    <input
                        className="bg-white/30 backdrop-blur-sm text-sky-900 placeholder-sky-400/60 border border-white/60 rounded-xl px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition"
                        type="text"
                        placeholder="مقدار"
                        onChange={(e) => onUpdate(item, e.target.value, "value")}
                        value={item.value}
                    />
                    <button 
                        className="bg-rose-400/80 hover:bg-rose-500 text-white px-4 py-1.5 rounded-full shadow-md shadow-rose-300/30 transition-all hover:scale-105"
                        onClick={() => onDelete(item)}
                    >
                        حذف
                    </button>
                </div>
            ))}
        </div>
    );
}