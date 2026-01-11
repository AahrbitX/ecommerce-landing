"use client";

import Link from "next/link";

export type NoticeBarProps = {
  item: { title: string; href: string; terms: string[] };
};

export const noticebarHeight = 40;

export const NoticeBar = ({ item }: NoticeBarProps) => {
  return (
    <div className="bg-linear-to-r from-pink-100/70 via-purple-100/70 to-blue-100/70 dark:from-pink-300/70 dark:via-purple-300/70 dark:to-blue-300/70 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-8xl items-center justify-center gap-x-3 px-6 py-2 sm:px-3.5">
        <Link
          href={`${item.href}?utm_source=landingpage`}
          target="_blank"
          className="text-sm text-foreground/80 hover:text-foreground text-center"
        >
          {item?.title}
        </Link>
      </div>
    </div>
  );
};
