import { useState } from 'react';
import KeyValueTable from './components/KeyValueTable';
import type { HeaderItem, ParamItem } from './types';
import axios from 'axios';

export default function App() {

  const [method, setMethod] = useState('GET');
  const [url, setURL] = useState('');
  const [params, setParams] = useState<ParamItem[]>([]);
  const [headers, setHeaders] = useState<HeaderItem[]>([]);
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<number>(null);
  const [response, setResponse] = useState<any>(null)

const handleSendRequest = async () => {
    setStatus(null);
    setResponse(null);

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
    <div className='p-4 border-2 border-white space-y-4'>
      <header className='flex justify-between border-2 border-white'>
        <h1 className='px-2 text-xl font-bold'>PigeonPost</h1>
        <button className='border-x-2 border-white px-6'>Settings</button>
      </header>

      <div className='flex flex-row justify-between space-x-4'>
        <article className='w-1/4 border-2 border-white'>
          {/* sidebar */}
        </article>
        
        <section className='w-3/4 border-2 border-white p-8'>
          <div className='border-2 border-white'>
            <form onSubmit={(e) => { e.preventDefault(); handleSendRequest(); }}>

              <select
                className='bg-black'
                value={method} 
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>

              <input 
                className='bg-black min-w-12'
                type="text"
                placeholder="آدرس API را وارد کنید"
                value={url} 
                onChange={(e) => setURL(e.target.value)} 
              />
              
              <button type="submit" className='border-2 border-white px-6'>
                Go
              </button>
            </form>
          </div>
          
          <div>
            <KeyValueTable
              title = "مدیریت پارامتر ها"
              buttonText = "افزودن پارامتر جدید"
              items = {params}
              onAdd={addParams}
              onDelete={deleteParam}
              onUpdate={updateParam}
            />
          </div>

          <div>
            <KeyValueTable
              title = "مدیریت هدر ها"
              buttonText = "افزودن هدر جدید"
              items = {headers}
              onAdd={addHeader}
              onDelete={deleteHeader}
              onUpdate={updateHeader}
            />
          </div>

          <div>
            <h1>بدنه</h1>
            <textarea
              value={body}
              placeholder='بدنه'
              onChange={(e) => setBody(e.target.value)}></textarea>
          </div>

          <div>
            <h1>پیش نمایش</h1>
            <div><strong>متد انتخاب شده:</strong> {method}</div>
            <div><strong>آدرس وارد شده:</strong> {url}</div>
            <div><strong>بدنه وارد شده:</strong> {body}</div>
          </div>

          {/* بخش نمایش پاسخ سرور */}
          <div>
              <div>
                <h1>پاسخ سرور</h1>
                <div>
                  {status}
                </div>
              </div>
              <div>
                <h1>دیتا</h1>
                  <pre style={{ background: '#222', color: '#fff', padding: '15px', borderRadius: '5px', overflowX: 'auto' }}>
                    {JSON.stringify(response, null, 2)}
                  </pre>
              </div>
              
            </div>
        </section>
      </div>
    </div>
  );
}