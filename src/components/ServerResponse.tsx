interface ServerResponseProps {
  status: any;
  response: any;
}

export function ServerResponse({
  status,
  response
}: ServerResponseProps) {
  return (
    <div className="space-y-4">
      {/* وضعیت */}
      <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70 text-center">
        <h1 className="font-bold text-sky-900">پاسخ سرور</h1>
        <div className="text-2xl font-mono mt-1">
          {status !== null && status !== undefined ? (
            <span className={`${status >= 200 && status < 300 ? 'text-emerald-500' : status === 0 ? 'text-amber-500' : 'text-rose-500'}`}>
              {status}
            </span>
          ) : (
            <span className="text-sky-400/60">—</span>
          )}
        </div>
      </div>

      {/* داده‌ها */}
      <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70">
        <h1 className="font-bold text-sky-900 mb-2">داده‌های پاسخ</h1>
        <pre className="bg-white/30 backdrop-blur-sm rounded-xl p-3 text-sm text-sky-800 overflow-auto max-h-60 border border-white/40">
          {response ? JSON.stringify(response, null, 2) : '(پاسخی دریافت نشده)'}
        </pre>
      </div>
    </div>
  );
}