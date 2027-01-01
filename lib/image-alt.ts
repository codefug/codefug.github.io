/** ![설명|400](src)처럼 alt 끝에 |숫자를 붙이면 그 폭(px)으로 보인다. */
export function parseAlt(alt?: string): { label?: string; width?: number } {
  const match = alt?.match(/^(.*?)\|(\d+)$/);
  return match ? { label: match[1], width: Number(match[2]) } : { label: alt };
}
