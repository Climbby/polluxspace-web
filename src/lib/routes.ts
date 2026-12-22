/** `/contactos?tipo=comercial` → `/contactos/?tipo=comercial` */
export function withSlash(to: string): string {
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(to)!;
  return `${path.endsWith('/') ? path : `${path}/`}${rest}`;
}
