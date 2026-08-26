declare module 'moduleTest' {
    export interface Config {
        apiKey: string,
        timeout?: number,
    }

    export function initialize(config: Config): void;
    export function fetchData<T = any>(url: string): Promise<T>;
}