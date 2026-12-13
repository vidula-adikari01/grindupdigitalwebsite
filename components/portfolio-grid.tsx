"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { systemColors, workItems } from "../data/site";
import { Laptop } from "./catch/laptop";
import { AppScreen } from "./catch/screens";
import { VideoSpinner } from "./video-spinner";

const systems = "Systems & Automations";
const filters = ["Videos", "Posts", "Web", systems];

export function PortfolioGrid() {
  const [active, setActive] = useState("Videos");
  // Only one video plays at a time; starting another unmounts or pauses the previous one.
  const [playingSlug, setPlayingSlug] = useState<string | null>(null);
  const stopVideo = useCallback(() => setPlayingSlug(null), []);
  // /portfolio?show=systems (or posts, web) opens straight on that tab.
  useEffect(() => {
    const show = new URLSearchParams(window.location.search).get("show");
    const match = show && filters.find((filter) => filter.toLowerCase().startsWith(show));
    if (match) setActive(match);
  }, []);
  const visible = workItems.filter((item) => item.category === active);
  const portraitVideos = visible.filter((item) => item.orientation === "portrait");
  const landscapeVideos = visible.filter((item) => item.orientation !== "portrait");

  const getVideoEmbedUrl = (href: string) => {
    if (!href) return "";

    if (href.includes("youtube.com/watch?v=")) {
      const videoId = href.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&autoplay=1`;
    }

    if (href.includes("drive.google.com/file/d/")) {
      const match = href.match(/file\/d\/([^/]+)/);
      const fileId = match?.[1];
      return fileId ? `https://drive.google.com/file/d/${fileId}/preview?rm=minimal` : href;
    }

    return href;
  };

  const renderCard = (item: (typeof workItems)[number], index: number) => {
    if (item.category === "Videos") {
      if (!item.image) return null;
      return (
        <VideoCard
          key={item.slug}
          item={item}
          embedUrl={getVideoEmbedUrl(item.href || "")}
          playing={playingSlug === item.slug}
          onToggle={() => setPlayingSlug((current) => (current === item.slug ? null : item.slug))}
          onStop={stopVideo}
        />
      );
    }

    if (item.category === systems) {
      return <SystemCard key={item.slug} item={item} />;
    }

    const CardTag = item.href ? motion.a : motion.article;
    const aspectClass = item.category === "Posts" ? "aspect-square" : "aspect-video";
    const isFeatured = active === "Web";
    const spanClass = isFeatured && (index === 0 || index === 1) ? "md:col-span-2" : "";

    if (!item.image) {
      return null;
    }

    return (
      <CardTag
        layout
        key={item.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        href={item.href}
        target={item.href ? "_blank" : undefined}
        rel={item.href ? "noreferrer" : undefined}
        tabIndex={0}
        aria-label={item.href ? `Open ${item.title} website` : undefined}
        className={`group relative self-start ${aspectClass} overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 outline-none transition-all duration-300 hover:scale-[1.01] hover:border-zinc-600 focus-visible:border-zinc-500 ${spanClass}`}
      >
        <div className="absolute inset-0">
          {item.image ? (
            <Image
              src={item.image}
              alt={`${item.title} preview`}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 33vw, 50vw"
              className={`object-cover transition duration-500 group-hover:scale-105 ${item.category === "Posts" ? "object-center" : "object-cover"}`}
              priority={index < 2}
            />
          ) : (
            <div className="h-full w-full bg-zinc-950" />
          )}
          {item.category !== "Posts" ? <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" /> : null}
          {item.category !== "Posts" ? (
            <div className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/35 p-2 text-white backdrop-blur">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </div>
          ) : null}
        </div>
        {item.category === "Web" ? (
          <div
            className={`absolute inset-x-0 bottom-0 p-4 sm:p-5 ${
              item.image
                ? "translate-y-6 bg-gradient-to-t from-black/90 via-black/70 to-transparent pt-16 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:pt-20"
                : ""
            }`}
          >
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand sm:text-xs">{item.category}</p>
            <h3 className="mb-2 text-base font-semibold text-white sm:text-lg">{item.title}</h3>
            <p className="text-xs leading-5 text-zinc-300 sm:text-sm sm:leading-6">{item.text}</p>
          </div>
        ) : null}
      </CardTag>
    );
  };

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
              active === filter ? "bg-zinc-800 text-white" : "border border-zinc-800 text-zinc-400 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {active === "Videos" ? (
        <>
            {portraitVideos.length ? (
              <motion.div layout className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:gap-6">
                {portraitVideos.map((item, index) => renderCard(item, index))}
              </motion.div>
            ) : null}
            {landscapeVideos.length ? (
              <motion.div
                layout
                className={`mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:gap-6 ${
                  portraitVideos.length ? "mt-3 sm:mt-5 lg:mt-6" : ""
                }`}
              >
                {landscapeVideos.map((item, index) => renderCard(item, index))}
              </motion.div>
            ) : null}
        </>
      ) : (
        <motion.div
          layout
          className={`mx-auto grid max-w-5xl gap-3 sm:gap-5 lg:gap-6 ${active === systems ? "grid-cols-1" : active === "Web" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}
        >
          {visible.map((item, index) => renderCard(item, index))}
        </motion.div>
      )}

    </div>
  );
}

// Colour banner: two-tone name, description and a picture on the right (below the text on phones).
function SystemCard({ item }: { item: (typeof workItems)[number] }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={item.href!}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br outline-none transition duration-300 hover:scale-[1.01] focus-visible:ring-2 focus-visible:ring-white md:min-h-[340px] ${systemColors[item.slug]}`}
      >
        <div className={`relative z-10 flex flex-1 flex-col p-7 sm:p-8 md:w-[45%]`}>
          <h3 className="text-3xl font-semibold leading-tight text-white">
            {item.title}
            <span className="block text-2xl text-white/60">{item.subtitle}</span>
          </h3>
          <p className="mt-4 text-sm leading-6 text-white/85">{item.text}</p>
          <span className="mt-auto flex items-center gap-3 pt-7 text-sm font-medium uppercase text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-950 transition group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
            {item.cta}
          </span>
        </div>

        {item.slug === "catch" ? (
          <div className="px-5 pb-7 md:absolute md:right-7 md:top-1/2 md:w-[48%] md:-translate-y-1/2 md:p-0">
            <Laptop label="The Catch inbox screen">
              {(compact) => <AppScreen active="inbox" compact={compact} />}
            </Laptop>
          </div>
        ) : item.slug === "garageos" ? (
          // Laptop behind, mechanic in front on the right edge.
          <div className="relative h-72 sm:h-96 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[55%]">
            <div className="absolute bottom-6 left-4 w-[78%] md:bottom-auto md:left-0 md:top-1/2 md:-translate-y-1/2">
              <Laptop label="The GarageOS home screen" appName="GarageOS">
                {() => (
                  <div className="relative h-full">
                    <Image src="/systems/garageos-dashboard.jpg" alt="" fill unoptimized className="object-cover object-left-top" />
                  </div>
                )}
              </Laptop>
            </div>
            <Image
              src={item.image!}
              alt=""
              width={520}
              height={1066}
              unoptimized
              className="absolute bottom-0 right-0 h-full w-auto drop-shadow-2xl [mask-image:linear-gradient(to_bottom,transparent,rgb(0_0_0/0.12)_12%,rgb(0_0_0/0.45)_25%,rgb(0_0_0/0.85)_36%,black_46%)] md:[mask-image:none]"
            />
          </div>
        ) : (
          <div className="relative mx-4 mb-5 aspect-[666/425] md:absolute md:inset-y-6 md:right-6 md:m-0 md:aspect-auto md:w-[52%]">
            <Image src={item.image!} alt="" fill unoptimized className="object-contain object-bottom drop-shadow-2xl md:object-right" />
          </div>
        )}
      </Link>
    </motion.div>
  );
}

type VideoCardProps = {
  item: (typeof workItems)[number];
  embedUrl: string;
  playing: boolean;
  onToggle: () => void;
  onStop: () => void;
};

// Thumbnail with a play button; plays in place. Local files use <video>, Drive/YouTube links swap in their player.
function VideoCard({ item, embedUrl, playing, onToggle, onStop }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(false);
  const aspectClass = item.orientation === "portrait" ? "aspect-[9/16]" : "aspect-video";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.play().catch(onStop);
    } else {
      video.pause();
    }
  }, [playing, onStop]);

  const showEmbed = playing && !item.video;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative self-start ${aspectClass} overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900`}
    >
      {item.video ? (
        <video
          ref={videoRef}
          src={item.video}
          poster={item.image}
          playsInline
          preload="none"
          onPlay={(event) => setLoading(event.currentTarget.readyState < HTMLMediaElement.HAVE_FUTURE_DATA)}
          onWaiting={() => setLoading(true)}
          onPlaying={() => setLoading(false)}
          onEnded={(event) => {
            event.currentTarget.load(); // back to the thumbnail
            onStop();
          }}
          className="h-full w-full object-cover"
        />
      ) : showEmbed ? (
        <>
        {/* The player covers the spinner once it has loaded. */}
        <VideoSpinner />
        <iframe
          src={embedUrl}
          title={item.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="relative h-full w-full"
        />
        </>
      ) : item.image ? (
        <Image
          src={item.image}
          alt={`${item.title} preview`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
      ) : null}

      {item.video && playing && loading && <VideoSpinner />}

      {!showEmbed && (
        <button
          type="button"
          onClick={onToggle}
          aria-label={playing ? `Pause ${item.title}` : `Play ${item.title}`}
          className="absolute inset-0 flex items-center justify-center bg-black/10 outline-none transition hover:bg-black/25 focus-visible:ring-2 focus-visible:ring-zinc-500"
        >
          {!playing && (
            <Play className="h-12 w-12 fill-white text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition group-hover:scale-110 sm:h-14 sm:w-14" />
          )}
        </button>
      )}
    </motion.div>
  );
}
