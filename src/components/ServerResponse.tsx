interface ServerResponseProps {
  status: any;
  response: any;
}

export function ServerResponse({
  status,
  response
}: ServerResponseProps) {
  return (
      <>
        {/* بخش نمایش پاسخ سرور */}
          <div className='flex flex-col space-y-2'>
            <div className='border-2 p-4 flex flex-col text-center'>
              <h1>پاسخ سرور</h1>
              <div>
                {status}
              </div>
            </div>
            <div className='border-2 p-4 flex flex-col text-center'>
              <h1>دیتا</h1>
                <pre>
                  {JSON.stringify(response, null, 2)}
                </pre>
            </div>
          </div>
      </>
  )
}