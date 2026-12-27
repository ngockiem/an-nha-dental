export function formatVND(amount: number): string {
  return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
}

export function isValidVietnamPhone(raw: string): boolean {
  const digits = (raw || '').replace(/[\s.\-()]/g, '');
  return /^(0|\+?84)(3|5|7|8|9)\d{8}$/.test(digits);
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
