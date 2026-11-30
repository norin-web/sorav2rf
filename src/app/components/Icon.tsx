import {
  Camera, Download, Pencil, Trash2, Frame, Heart, Image, LayoutGrid, Library, Palette, Phone, RefreshCw, Send, Share2, Smartphone, Type, User, WandSparkles,
} from "lucide-react";

const map = {
  type: Type, image: Image, layout: LayoutGrid, palette: Palette, frame: Frame, wand: WandSparkles,
  refresh: RefreshCw, library: Library, camera: Camera, heart: Heart, download: Download, share: Share2,
  user: User, phone: Smartphone, send: Send, call: Phone, pencil: Pencil, trash: Trash2,
};

export type IconName = keyof typeof map;

export default function Icon({ name, size }: { name: string; size?: number }) {
  const C = map[name as IconName] ?? Type;
  return <C size={size} aria-hidden="true" strokeWidth={1.7} />;
}
