export function isEmail(value: string): boolean {
  return /.+@.+\..+/.test(value);
}

export function required(value: string | null | undefined): boolean {
  return Boolean(value && String(value).trim().length > 0);
}
