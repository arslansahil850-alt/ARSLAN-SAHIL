"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillVideoBackground({ sources }) {
  const cardRef = useRef(null);
  const activeElementRef = useRef(0);
  const activeIndexRef = useRef(0);
  const preparedIndexRef = useRef(-1);
  const transitionTimerRef = useRef(null);
  const mountedRef = useRef(true);
  const [isInView, setIsInView] = useState(false);

  const videos = useRef([]);

  function getActiveVideo() {
    return videos.current[activeElementRef.current];
  }

  function getStandbyVideo() {
    return videos.current[activeElementRef.current === 0 ? 1 : 0];
  }

  function waitUntilReady(video) {
    if (video.readyState >= 2) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const handleReady = () => {
        cleanup();
        resolve();
      };
      const handleError = () => {
        cleanup();
        reject(new Error("Unable to load background video"));
      };
      const cleanup = () => {
        video.removeEventListener("loadeddata", handleReady);
        video.removeEventListener("canplay", handleReady);
        video.removeEventListener("error", handleError);
      };

      video.addEventListener("loadeddata", handleReady);
      video.addEventListener("canplay", handleReady);
      video.addEventListener("error", handleError);
    });
  }

  function prepareVideo(index) {
    if (!sources.length || preparedIndexRef.current === index) {
      return Promise.resolve();
    }

    const standby = getStandbyVideo();
    preparedIndexRef.current = index;
    standby.src = sources[index];
    standby.load();

    return waitUntilReady(standby).catch(() => {
      preparedIndexRef.current = -1;
    });
  }

  async function crossfadeTo(index) {
    if (!sources.length || !mountedRef.current) {
      return;
    }

    const outgoing = getActiveVideo();
    const incoming = getStandbyVideo();

    await prepareVideo(index);
    if (!mountedRef.current) {
      return;
    }

    incoming.currentTime = 0;
    try {
      await incoming.play();
    } catch {
      incoming.currentTime = 0;
    }

    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");

    activeElementRef.current = activeElementRef.current === 0 ? 1 : 0;
    activeIndexRef.current = index;
    preparedIndexRef.current = -1;

    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }

    transitionTimerRef.current = window.setTimeout(() => {
      outgoing.pause();
      outgoing.currentTime = 0;

      const nextIndex = (activeIndexRef.current + 1) % sources.length;
      prepareVideo(nextIndex);
    }, 900);
  }

  useEffect(() => {
    mountedRef.current = true;
    const card = cardRef.current;

    if (!card || !sources.length) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "200px 0px", threshold: 0.12 }
    );

    observer.observe(card);

    return () => {
      mountedRef.current = false;
      observer.disconnect();
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [sources]);

  useEffect(() => {
    if (!sources.length) {
      return;
    }

    const active = videos.current[0];
    const standby = videos.current[1];
    activeElementRef.current = 0;
    activeIndexRef.current = 0;
    preparedIndexRef.current = -1;

    active.src = sources[0];
    active.load();
    active.classList.add("is-active");
    standby.src = sources.length > 1 ? sources[1] : sources[0];
    standby.load();
    standby.classList.remove("is-active");
  }, [sources]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    videos.current.forEach((video) => video?.pause());

    if (isInView && !reduceMotion) {
      getActiveVideo()?.play().catch(() => {});
    }
  }, [isInView]);

  function handleTimeUpdate(video) {
    if (video !== getActiveVideo() || !isInView) {
      return;
    }

    if (
      Number.isFinite(video.duration) &&
      video.duration - video.currentTime <= 2.5 &&
      preparedIndexRef.current === -1
    ) {
      const nextIndex = (activeIndexRef.current + 1) % sources.length;
      prepareVideo(nextIndex);
    }
  }

  function handleEnded(video) {
    if (video !== getActiveVideo()) {
      return;
    }

    const nextIndex = (activeIndexRef.current + 1) % sources.length;
    crossfadeTo(nextIndex);
  }

  if (!sources.length) {
    return null;
  }

  return (
    <div ref={cardRef} className="skill-card-video-background" aria-hidden="true">
      {[0, 1].map((videoIndex) => (
        <video
          key={videoIndex}
          ref={(element) => {
            videos.current[videoIndex] = element;
            if (element) {
              element.defaultMuted = true;
              element.volume = 0;
            }
          }}
          className={`skill-card-video ${videoIndex === 0 ? "is-active" : ""}`}
          muted
          autoPlay
          playsInline
          preload="metadata"
          disablePictureInPicture
          onTimeUpdate={(event) => handleTimeUpdate(event.currentTarget)}
          onEnded={(event) => handleEnded(event.currentTarget)}
        />
      ))}
      <div className="skill-card-video-overlay" />
    </div>
  );
}
