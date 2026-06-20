import { useState } from 'react';
import KeyValueTable from './components/KeyValueTable';
import type { HeaderItem, ParamItem } from './types';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Header from './components/Header'
import { ServerResponse } from './components/ServerResponse';
import type { HistoryItem } from './types';

export default function App() {

  const [method, setMethod] = useState('GET');
  const [url, setURL] = useState('');
  const [params, setParams] = useState<ParamItem[]>([]);
  const [headers, setHeaders] = useState<HeaderItem[]>([]);
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<number>(null);
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [urlError, setUrlError] = useState('');

  const [history, setHistory] = useState<HistoryItem[]>([]);

const handleSendRequest = async () => {
    setStatus(null);
    setResponse(null);

    const trimmedUrl = url.trim();
    if(!trimmedUrl) {
      setUrlError("لطفاً آدرس مقصد را برای پرواز کبوتر وارد کنید.");
      return;
    }

    const urlPattern = /^(https?:\/\/.+\..+)/i;
    if(!urlPattern.test(trimmedUrl)) {
      setUrlError("نشانی نامعتبر! آدرس حتماً باید با http:// یا https:// شروع شود.");
      return;
    }

    setLoading(true);

    const axiosParams: Record<string, string> = {};
    params.forEach(p => {
      if (p.key.trim() !== "") {
        axiosParams[p.key] = p.value;
      }
    });

    const axiosHeaders: Record<string, string> = {};
    headers.forEach(h => {
      if (h.key.trim() !== "") {
        axiosHeaders[h.key] = h.value;
      }
    });
    
    try {
      const result = await axios({
        method: method,
        url: url,
        params: axiosParams,
        headers: axiosHeaders,
        data: (method !== 'GET' && body) ? JSON.parse(body) : undefined
      });

      setStatus(result.status);
      setResponse(result.data);
      
      const newHistory : HistoryItem = {
        id : crypto.randomUUID(),
        method : method,
        url : url,
        timestamp : new Date().toLocaleDateString('fa-IR'),
      }
      
      setHistory([...history, newHistory]);

    } catch (error: any) {
      if (error.response) {
        setStatus(error.response.status);
        setResponse(error.response.data);
      } else if (error.request) {
        setStatus(0);
        setResponse({ error: "پاسخی از سرور دریافت نشد. وضعیت شبکه یا CORS را بررسی کنید." });
      } else {
        setStatus(400);
        setResponse({ error: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  const addHeader = () => {
    const newHeader : HeaderItem = {
      id : crypto.randomUUID(),
      key : "",
      value : ""
    }
    setHeaders([...headers, newHeader]);
  }

  const deleteHeader = (header) => {
    const newHeaders = headers.filter((currentHeader) => currentHeader.id !== header.id)
    setHeaders(newHeaders)
  }

  const updateHeader = (header, text, box) => {
    const newHeaders = headers.map((currentHeader) => {
      if(currentHeader.id === header.id) {
        return { ...currentHeader, [box]: text }
      }
      return currentHeader
    })
    setHeaders(newHeaders);
  }

  const addParams = () => {
    const newParms : ParamItem = {
      id : crypto.randomUUID(),
      key : "",
      value : ""
    }
    setParams([...params, newParms]);
  }

  const deleteParam = (param) => {
    const newParams = params.filter((currentParam) => currentParam.id !== param.id)
    setParams(newParams)
  }

  const updateParam = (param, text, box) => {
    
    const newParams = params.map((currentParam) => {
      if (currentParam.id === param.id) {
        return { ...currentParam, [box]: text}
      }
      return currentParam;
    })
    
    setParams(newParams);
  }

  return (
    <div className="p-6 space-y-6 bg-white/30 backdrop-blur-sm rounded-3xl shadow-2xl shadow-cyan-300/20 border border-white/60">
      {/* هدر */}
      <header className="flex justify-between">
        <Header />
      </header>

      {/* بخش اصلی: سایدبار + محتوا */}
      <div className="flex flex-row justify-between space-x-4">
        {/* سایدبار تاریخچه */}
        <aside className="w-1/4">
          <Sidebar items={history} />
        </aside>
        
        {/* بخش اصلی فرم و پاسخ */}
        <section className="w-3/4 space-y-6">
          {/* فرم آدرس و متد */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70">
            <form
              className="flex flex-row items-center gap-2"
              onSubmit={(e) => { e.preventDefault(); handleSendRequest(); }}
            >
              <select
                className="bg-white/30 backdrop-blur-sm text-sky-900 border border-white/60 rounded-xl px-4 py-2.5 flex-1 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition"
                value={method} 
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>

              <input 
                className="bg-white/30 backdrop-blur-sm text-sky-900 placeholder-sky-400/60 border border-white/60 rounded-xl px-4 py-2.5 flex-[8] focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition"
                type="text"
                placeholder="آدرس API را وارد کنید"
                value={url} 
                onChange={(e) => setURL(e.target.value)} 
              />
              
              <button 
                type="submit" 
                className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-sky-300/50 transition-all hover:scale-105 flex-1"
              >
                پرواز
              </button>
            </form>
          </div>

          {/* جداول پارامترها و هدرها */}
          <div className="flex flex-row justify-between space-x-4">
            <KeyValueTable
              title="مدیریت پارامترها"
              buttonText="+ افزودن پارامتر"
              items={params}
              onAdd={addParams}
              onDelete={deleteParam}
              onUpdate={updateParam}
            />
            <KeyValueTable
              title="مدیریت هدرها"
              buttonText="+ افزودن هدر"
              items={headers}
              onAdd={addHeader}
              onDelete={deleteHeader}
              onUpdate={updateHeader}
            />
          </div>

          {/* بدنه درخواست */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70">
            <h1 className="font-bold text-sky-900 mb-2">بدنه (Body)</h1>
            <textarea
              className="w-full bg-white/30 backdrop-blur-sm text-sky-900 placeholder-sky-400/60 border border-white/60 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-sky-400/50 transition resize-y"
              rows={4}
              value={body}
              placeholder='بدنه درخواست را به صورت JSON وارد کنید'
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          {/* پیش‌نمایش */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-cyan-300/10 border border-white/70">
            <h1 className="font-bold text-sky-900 mb-2">پیش‌نمایش درخواست</h1>
            <div className="space-y-1 text-sky-800">
              <div><span className="font-semibold">متد:</span> {method}</div>
              <div><span className="font-semibold">آدرس:</span> {url || '(خالی)'}</div>
              <div><span className="font-semibold">بدنه:</span> {body || '(خالی)'}</div>
            </div>
          </div>

          {/* پاسخ سرور */}
          <ServerResponse status={status} response={response} />
        </section>
      </div>
    </div>
  );
}