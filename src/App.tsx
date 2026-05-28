import { useState } from 'react';

export default function App() {

  const [method, setMethod] = useState('GET');
  const [url, setURL] = useState('');

  return (
    <>
      <div>
        <h1>Poster Man</h1>
      </div>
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
        <h1>پیش نمایش</h1>
        <div><strong>متد انتخاب شده:</strong> {method}</div>
        <div><strong>آدرس وارد شده:</strong> {url}</div>
      </div>
    </>
  );
}