let staticHostingMode = false;

export function isStaticHostingMode(): boolean {
  return staticHostingMode;
}

export function setStaticHostingMode(value: boolean): void {
  staticHostingMode = value;
}
