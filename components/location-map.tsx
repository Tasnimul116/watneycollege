import { COLLEGE_MAP_EMBED_URL } from "@/lib/location";

export default function LocationMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-watney-blue-accent shadow-lg">
      <iframe
        src={COLLEGE_MAP_EMBED_URL}
        title="Map showing Watney College Dubai, Dubai Knowledge Park"
        className="block h-80 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
