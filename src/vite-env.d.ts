/// <reference types="vite/client" />

declare global {
  interface Window {
    $: JQueryStatic;
    jQuery: JQueryStatic;
  }
  const $: JQueryStatic;
  const jQuery: JQueryStatic;
}

interface JQueryStatic {
  (selector: string | Element | Document): JQuery;
  (callback: () => void): void;
}

interface JQuery {
  addClass(className: string): JQuery;
  removeClass(className: string): JQuery;
  fadeIn(duration?: number, callback?: () => void): JQuery;
  fadeOut(duration?: number, callback?: () => void): JQuery;
  animate(properties: Record<string, number | string>, duration?: number, callback?: () => void): JQuery;
  css(property: string, value: string): JQuery;
  each(callback: (index: number, element: Element) => void): JQuery;
  on(event: string, handler: (event: Event) => void): JQuery;
  attr(name: string): string | undefined;
  offset(): { top: number; left: number } | undefined;
  delay(duration: number): JQuery;
  queue(callback: (next: () => void) => void): JQuery;
  dequeue(): JQuery;
}

export {};
