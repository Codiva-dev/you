/** Lectura / escritura en objetos JSON con rutas tipo `hero.titleLines` o `services.items.0.title`. */

export function getByDotPath(obj: unknown, path: string): unknown {
  let cur: unknown = obj;
  for (const key of path.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    const k = /^\d+$/.test(key) ? Number(key) : key;
    cur = (cur as Record<string | number, unknown>)[k as string | number];
  }
  return cur;
}

export function setByDotPath(root: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split(".");
  if (parts.length === 1) {
    root[parts[0]!] = value as unknown;
    return;
  }

  function walk(target: unknown, i: number): void {
    const key = parts[i]!;
    const k = /^\d+$/.test(key) ? Number(key) : key;
    const isLast = i === parts.length - 1;
    if (isLast) {
      (target as Record<string | number, unknown>)[k as string | number] = value;
      return;
    }
    const nextKey = parts[i + 1]!;
    const isNextIndex = /^\d+$/.test(nextKey);
    const t = target as Record<string | number, unknown>;
    let child = t[k as string | number];
    if (child === undefined || child === null || typeof child !== "object") {
      child = isNextIndex ? [] : {};
      t[k as string | number] = child;
    }
    walk(child, i + 1);
  }

  walk(root, 0);
}
