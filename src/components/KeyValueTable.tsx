import type { HeaderItem, ParamItem } from "../types";

interface KeyValueTableProps {
  title: string;
  buttonText: string;
  items: ParamItem[] | HeaderItem[];
  onAdd: () => void;
  onDelete: (item: any) => void;
  onUpdate: (item: any, text: string, box: 'key' | 'value') => void;
}

export default function keyValueTable({
  title,
  buttonText,
  items,
  onAdd,
  onDelete,
  onUpdate
}: KeyValueTableProps) {
    return (
        <>
          <div className='border flex flex-col my-4'>
            <div className='border flex flex-row justify-between'>
              <h1 className="font-bold flex-[6]">{title}</h1>
              <button className='border px-6 flex-1' onClick={onAdd}>{buttonText}</button>
            </div>

            {items.map((item) => (
              <div className='text-center' key={item.id}>
                <input
                  className="bg-black border"
                  type='text'
                  placeholder='key'
                  onChange={(e) => onUpdate(item, e.target.value, "key")}
                  value={item.key}
                >  
                </input>
                <input
                  className="bg-black border"
                  type='text'
                  placeholder='value'
                  onChange={(e) => onUpdate(item, e.target.value, "value")}
                  value={item.value}
                >
                </input>
                <button className="border px-4" onClick={() => onDelete(item)}>حذف</button>
              </div>
            ))}
          </div>
        </>
    )
}
