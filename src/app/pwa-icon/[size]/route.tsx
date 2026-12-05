import { renderIcon } from "@/lib/icon-image";

export async function GET(_req: Request, ctx: { params: Promise<{ size: string }> }) {
  const { size } = await ctx.params;
  const n = Math.min(1024, Math.max(48, Number.parseInt(size, 10) || 192));
  return renderIcon(n);
}
