export default function Header() {
    function handleSetting() {
        
    }
    return(
        <>
            <h1 className='px-2 text-xl font-bold'>PigeonPost</h1>
            <button
                className='border-x-2 px-6'
                onClick={handleSetting}   
            >
            Settings
            </button>
        </>
    )
}