export default function Header() {
    function handleSetting() {
        // قرارداد تنظیمات
    }
    
    return(
        <div className="flex justify-between items-center w-full bg-white/60 backdrop-blur-md p-3 px-5 rounded-2xl border border-white/80 shadow-lg shadow-cyan-300/10">
            <h1 className="text-2xl font-bold bg-sky-600 bg-clip-text text-transparent flex items-center gap-2">
                🕊️ کبوتر نامه‌رسان
            </h1>
            <button
                className="text-sm bg-sky-400 hover:from-purple-500 hover:to-sky-500 text-white font-medium px-5 py-2 rounded-full shadow-md shadow-purple-300/40 transition-all hover:scale-105 flex items-center gap-1"
                onClick={handleSetting}
            >
                ⚙️ تربیت کبوتر
            </button>
        </div>
    );
}