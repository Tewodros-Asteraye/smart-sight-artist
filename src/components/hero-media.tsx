import heroLandscape from '@/assets/projects/waste-biogas-facility.webp';
import { media } from '@/lib/media';
import video from '@/assets/savanna.webm';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AfricaOutlineMap } from '@/components/AfricaOutlineMap';

export function HeroMedia() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setReady(true);
          setPlaying(true);
        })
        .catch(() => {
          setPlaying(false);
        });
    }
  }, []);

  const toggleVideo = () => {
    const el = ref.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      setPlaying(false);
    } else {
      el.muted = true;
      el.play()
        .then(() => {
          setReady(true);
          setPlaying(true);
        })
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <img
        className="hero-media hero-media-photo"
        src={heroLandscape || media.landscape}
        alt="Wind turbines across lush green rolling hills under sunlit clouds"
        fetchPriority="high"
      />
      <video
        ref={ref}
        className={`hero-media hero-media-video ${ready ? 'is-visible' : ''}`}
        src={video}
        poster={heroLandscape || media.landscape}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Aerial stock footage of savanna landscape"
        onLoadedData={() => setReady(true)}
        onPlaying={() => {
          setReady(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setReady(false);
          setPlaying(false);
        }}
      />
      <div className="hero-africa-art" aria-hidden="true">
        <div className="hero-sun-glow" />
        <AfricaOutlineMap variant="hero" className="hero-africa-svg" showMarker />
      </div>
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-media-control">
        <Button
          variant="inverse"
          size="icon"
          className="hero-video-btn"
          aria-label={playing ? 'Pause landscape video' : 'Play landscape video'}
          title={playing ? 'Pause landscape video' : 'Play landscape video'}
          onClick={toggleVideo}
        >
          {playing ? <Pause /> : <Play />}
        </Button>
      </div>
    </>
  );
}
