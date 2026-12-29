import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { USER } from "@/features/portfolio/data/user";

const discordInvite = "discord://discord.gg/dH7v3FARX";

export const metadata: Metadata = {
  title: "Linktree",
  description: "Join the Sha Explains community on Discord.",
  alternates: { canonical: "/linktree" },
};

export default function LinktreePage() {
  return (
    <main className="min-h-dvh bg-black px-5 text-zinc-50 [color-scheme:dark]">
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col border-x border-zinc-900">
        <header className="border-b border-zinc-900 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm font-mono text-sm text-zinc-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ArrowLeftIcon aria-hidden="true" className="size-4" />
            Portfolio
          </Link>
        </header>

        <div className="flex flex-1 flex-col justify-center px-5 py-16 sm:px-8">
          <div className="mb-10 flex flex-col items-center text-center">
            <Image
              src={USER.avatar}
              alt=""
              width={88}
              height={88}
              className="mb-5 size-22 rounded-full border border-zinc-800 bg-zinc-950 object-cover ring-4 ring-zinc-950"
            />
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {USER.displayName}
            </h1>
            <p className="mt-2 font-mono text-sm text-zinc-400">
              @{USER.username}
            </p>
          </div>

          <a
            href={discordInvite}
            aria-describedby="discord-app-note"
            className="group flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition-colors hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:gap-4"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-zinc-800 bg-black">
              <Image
                src="/discord-clyde-white.svg"
                alt=""
                width={28}
                height={21}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-semibold">Join Discord</span>
              <span className="mt-0.5 block text-sm text-zinc-400">
                Sha Explains server
              </span>
            </span>
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-5 shrink-0 text-zinc-400 transition-colors group-hover:text-white"
            />
          </a>
          <p
            id="discord-app-note"
            className="mt-4 text-center font-mono text-xs text-zinc-400"
          >
            Requires the Discord app.
          </p>
        </div>
      </div>
    </main>
  );
}
