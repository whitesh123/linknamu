import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
          priority
          // SVG·외부 URL 이미지는 Next.js 이미지 최적화 없이 그대로 사용
          // (placehold.co는 확장자 없이 SVG를 반환함)
          unoptimized={image.endsWith(".svg") || /^https?:\/\//.test(image)}
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500 text-3xl font-bold text-white ring-2 ring-gray-200 dark:ring-gray-700"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{bio}</p>
    </header>
  );
}
