declare module 'page-flip' {
  export class PageFlip {
    constructor(htmlElement: HTMLElement, setting: Record<string, unknown>);
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    loadFromImages(images: string[]): void;
    on(eventName: string, callback: (e: { data?: unknown }) => void): void;
    flipNext(corner?: 'top' | 'bottom'): void;
    flipPrev(corner?: 'top' | 'bottom'): void;
    destroy(): void;
  }
}
