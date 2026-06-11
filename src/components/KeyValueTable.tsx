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
          <div>
            <h1>{title}</h1>
            <button onClick={onAdd}>{buttonText}</button>

            {items.map((item) => (
              <div key={item.id}>
                <input
                  type='text'
                  placeholder='key'
                  onChange={(e) => onUpdate(item, e.target.value, "key")}
                  value={item.key}
                >  
                </input>
                <input
                  type='text'
                  placeholder='value'
                  onChange={(e) => onUpdate(item, e.target.value, "value")}
                  value={item.value}
                >
                </input>
                <button onClick={() => onDelete(item)}>حذف</button>
              </div>
            ))}
          </div>
        </>
    )
}
