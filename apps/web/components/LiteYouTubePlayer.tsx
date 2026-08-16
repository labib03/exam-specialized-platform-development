'use client';

import React from 'react';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

type PosterQuality = 'default' | 'mqdefault' | 'hqdefault' | 'sddefault' | 'maxresdefault';

interface LiteYouTubePlayerProps {
  id: string;
  title: string;
  poster?: PosterQuality;
  aspectHeight?: number;
  aspectWidth?: number;
}

export function LiteYouTubePlayer({
  id,
  title,
  poster = 'hqdefault',
  aspectHeight = 9,
  aspectWidth = 16,
}: LiteYouTubePlayerProps) {
  if (!id) {
    return (
      <div className="w-full aspect-video bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 text-sm">
        Video tidak tersedia
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl shadow-lg border border-slate-200/80 bg-slate-900">
      <LiteYouTubeEmbed
        id={id}
        title={title}
        poster={poster}
        aspectHeight={aspectHeight}
        aspectWidth={aspectWidth}
        noCookie={true}
        playlist={false}
      />
    </div>
  );
}

export default LiteYouTubePlayer;
