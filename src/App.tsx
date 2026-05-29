import { useState } from 'react';

interface ParamItem {
  id : string;
  key : string;
  value : string;
}

interface headerItems {
  id : string;
  key : string;
  value : string;
}

export default function App() {

  const [method, setMethod] = useState('GET');
  const [url, setURL] = useState('');
  const [params, setParams] = useState<ParamItem[]>([]);
  const [headers, setHeaders] = useState<headerItems[]>([]);
  const [body, setBody] = useState('');

  const addHeader = () => {
    const newHeader : headerItems = {
      id : crypto.randomUUID(),
      key : "",
      value : ""
    }
    setHeaders([...headers, newHeader]);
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

  const deleteHeader = (header) => {
    const newHeaders = headers.filter((currentHeader) => currentHeader.id !== header.id)
    setHeaders(newHeaders)
  }

  const addParms = () => {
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
    <>
      <header>
        <div>
          <h1>PigeonPost</h1>
        </div>
        <div>
          setting
        </div>
      </header>

      <article>
        {/* sidebar */}
      </article>
      
      <section>
        <div>
          <form onSubmit={(e) => e.preventDefault()}>

            <select 
              value={method} 
              onChange={(e) => setMethod(e.target.value)}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>

            <input 
              type="text"
              placeholder="آدرس API را وارد کنید"
              value={url} 
              onChange={(e) => setURL(e.target.value)} 
            />
            
            <button type="submit">Submit</button>
          </form>
        </div>
        
        <div>
          <h1>مدیریت پارامترها</h1>
          <button onClick={addParms}>افزودن پارامتر ها</button>

          {params.map((param) => (
            <div key={param.id}>
              <input
                type='text'
                value={param.key}
                placeholder='key'
                onChange={(e) => updateParam(param, e.target.value, 'key')}
              >
              </input>

              <input
                type='text'
                value={param.value}
                placeholder='value'
                onChange={(e) => updateParam(param, e.target.value, 'value')}
              >
              </input>
              <button onClick={() => deleteParam(param)}>حذف</button>
            </div>
          ))}
        </div>

        <div>
          <h1>مدیریت هدر ها</h1>
          <button onClick={addHeader}>افزودن هدر ها</button>

          {headers.map((header) => (
            <div key={header.id}>
              <input
                type='text'
                placeholder='key'
                onChange={(e) => updateHeader(header, e.target.value, "key")}
                value={header.key}
              >  
              </input>
              <input
                type='text'
                placeholder='value'
                onChange={(e) => updateHeader(header, e.target.value, "value")}
                value={header.value}
              >
              </input>
              <button onClick={() => deleteHeader(header)}>حذف</button>
            </div>
          ))}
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
      </section>
      
    </>
  );
}