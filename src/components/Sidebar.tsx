import type { HistoryItem } from "../types"

interface SidebarProps {
    items: HistoryItem[];
}

export default function Sidebar({
    items
}: SidebarProps) {
    return (
        <> 
            <div className="p-4">
                <div className="border p-4">
                    <div className="flex flex-row justify-between">
                        <h2>تاریخچه</h2>
                        <button>پاک کردن</button>
                    </div>
                    <div>
                        <div>
                        {items.map((item) => (
                            <div
                                className="border mt-4"
                                key={item.id}
                            >
                                <span>{item.method} </span>
                                <span>{item.url}</span>
                                <p>{item.timestamp}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
                <div>
                    <h2>کلکسیون</h2>
                    <div>
                        <div>
                        
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}