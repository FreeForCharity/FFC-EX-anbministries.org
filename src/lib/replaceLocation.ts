/** Replaces the current page with `url`, kept out of the back-button history. */
export function replaceLocation(url: string): void {
  window.location.replace(url)
}
