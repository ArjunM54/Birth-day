import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { MUSIC_PLAYER } from '../data/content';

export function MusicPlayer() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'paused' | 'error'
  const [isExpanded, setIsExpanded] = useState(true);
  const playerRef = useRef(null);
  const containerId = 'yt-music-player-hidden';
  const pendingPlayRef = useRef(false);

  const loadAndPlayYouTube = () => {
    setStatus('loading');
    pendingPlayRef.current = true;

    const initPlayer = () => {
      if (playerRef.current) {
        try {
          playerRef.current.playVideo();
        } catch {
          setStatus('error');
        }
        return;
      }

      if (!window.YT || !window.YT.Player) {
        setStatus('error');
        return;
      }

      try {
        playerRef.current = new window.YT.Player(containerId, {
          height: '0',
          width: '0',
          videoId: MUSIC_PLAYER.youtubeVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: MUSIC_PLAYER.youtubeVideoId,
            modestbranding: 1,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              if (pendingPlayRef.current) {
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === 1) {
                setStatus('playing');
              } else if (event.data === 2) {
                setStatus('paused');
              } else if (event.data === 0) {
                event.target.playVideo();
              }
            },
            onError: () => {
              setStatus('error');
            },
          },
        });
      } catch {
        setStatus('error');
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
      return;
    }

    const existingScript = document.getElementById('youtube-iframe-api');
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.id = 'youtube-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.onerror = () => setStatus('error');
      document.body.appendChild(tag);
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      initPlayer();
    };

    setTimeout(() => {
      if (pendingPlayRef.current && (!window.YT || !window.YT.Player)) {
        setStatus((curr) => (curr === 'loading' ? 'error' : curr));
      }
    }, 6500);
  };

  useEffect(() => {
    return () => {
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (status === 'idle' || status === 'error') {
      loadAndPlayYouTube();
      return;
    }

    if (status === 'playing' && playerRef.current) {
      pendingPlayRef.current = false;
      playerRef.current.pauseVideo();
      setStatus('paused');
    } else if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      pendingPlayRef.current = true;
      playerRef.current.playVideo();
      setStatus('playing');
    }
  };

  const isPlaying = status === 'playing';
  const hasStarted = status !== 'idle';

  const statusText =
    status === 'playing'
      ? MUSIC_PLAYER.playingStatus
      : status === 'paused'
        ? MUSIC_PLAYER.pausedStatus
        : status === 'loading'
          ? MUSIC_PLAYER.loadingStatus
          : MUSIC_PLAYER.errorMessage;

  const buttonText =
    status === 'idle' || status === 'error'
      ? MUSIC_PLAYER.buttonLabel
      : isPlaying
        ? MUSIC_PLAYER.pauseLabel
        : MUSIC_PLAYER.resumeLabel;

  return (
    <aside
      className="floating-music-dock"
      aria-label="Surprise Music Control"
      style={
        !hasStarted
          ? {
              width: 'auto',
              maxWidth: 'calc(100vw - 24px)',
              padding: '8px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.85)',
            }
          : undefined
      }
    >
      {/* Hidden YouTube player mount */}
      <div
        id={containerId}
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', opacity: 0 }}
        aria-hidden="true"
      />

      {!hasStarted ? (
        <button
          type="button"
          className="btn-floral"
          onClick={handleTogglePlay}
          style={{
            padding: '11px 22px',
            fontSize: '0.9rem',
            whiteSpace: 'nowrap',
          }}
        >
          <Music size={16} aria-hidden="true" />
          <span>{MUSIC_PLAYER.buttonLabel}</span>
        </button>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className={`music-disc ${isPlaying ? 'is-spinning' : ''}`}
              aria-hidden="true"
            />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    lineHeight: 1.4,
                    color: 'var(--burgundy)',
                  }}
                >
                  {statusText}
                </p>

                <div className={`eq-bars ${isPlaying ? 'is-active' : ''}`} aria-hidden="true">
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                  <span className="eq-bar" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--burgundy)',
                cursor: 'pointer',
                fontSize: '0.78rem',
                padding: '4px 6px',
              }}
              aria-label={isExpanded ? 'Minimize pannu' : 'Open pannu'}
            >
              {isExpanded ? '▾' : '▴'}
            </button>
          </div>

          {isExpanded && (
            <div style={{ marginTop: '10px' }}>
              <button
                type="button"
                className="btn-floral"
                onClick={handleTogglePlay}
                style={{
                  padding: '8px 16px',
                  fontSize: '0.84rem',
                  width: '100%',
                }}
              >
                {isPlaying ? (
                  <Pause size={15} aria-hidden="true" />
                ) : (
                  <Play size={15} aria-hidden="true" />
                )}
                <span>{buttonText}</span>
              </button>
            </div>
          )}
        </>
      )}
    </aside>
  );
}
