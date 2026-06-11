export interface keyValueTable {
    id : string;
    key : string;
    value : string;
}

export interface ParamItem extends keyValueTable {}
export interface HeaderItem extends keyValueTable {}