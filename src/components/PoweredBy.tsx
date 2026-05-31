import { FaHeart } from "react-icons/fa6";

export default function PoweredBy() {
  return (
    <div className="flex items-center justify-center gap-1.5 border-t border-line py-5 text-xs text-muted">
      <span>Powered by</span>
      <span className="font-semibold text-olive">Fpvn</span>
      <FaHeart className="h-3 w-3 text-gold" />
    </div>
  );
}
