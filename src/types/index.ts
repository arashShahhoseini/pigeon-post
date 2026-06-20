export interface keyValueTable {
    id : string;
    key : string;
    value : string;
}

export interface HistoryItem {
    id : string;
    method : string;
    url : string;
    timestamp : string;
}

export interface ParamItem extends keyValueTable {}
export interface HeaderItem extends keyValueTable {}