import Image from 'next/image';

import type { ProjectImage } from '@/constants/index';

type ProjectFrameProps = {
  image: ProjectImage;
};

export default function ProjectFrame({ image }: ProjectFrameProps) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[22px] border-[5px] border-(--line) bg-card sm:border-[6px]">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 40rem, calc(100vw - 6rem)"
        data-motion="shot"
        className="h-full w-full object-cover object-left-top"
      />
    </div>
  );
}
