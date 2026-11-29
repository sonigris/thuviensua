import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ArchiveMediaFrameProps {
  image: string | null;
  alt: string;
  recordCode: string;
  permissionNote?: string;
  aspectClass?: string;
  compact?: boolean;
}

export function ArchiveMediaFrame({
  image,
  alt,
  recordCode,
  permissionNote,
  aspectClass = 'aspect-[4/3]',
  compact = false,
}: ArchiveMediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden border border-[#D6C7B2] bg-[#EFE8DA] ${aspectClass}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center border border-dashed border-[#C4B299] bg-[#F4EFE4] px-5 py-6 text-center ${aspectClass}`}
      aria-label={`Khu vực ảnh trống cho bản ghi ${recordCode}`}
    >
      <span className="font-mono text-[11px] tracking-wider text-[#6E5641] tabular-nums">
        {recordCode}
      </span>
      <ImageOff className="mt-2.5 h-6 w-6 text-[#8C735B]" aria-hidden="true" />
      <p className="mt-2 font-serif text-base font-semibold text-[#4A3525]">
        Chưa có tư liệu ảnh được phép sử dụng
      </p>
      {!compact && permissionNote && (
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6E5641]">
          {permissionNote}
        </p>
      )}
    </div>
  );
}
