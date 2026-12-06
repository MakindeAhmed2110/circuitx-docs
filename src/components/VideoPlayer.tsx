type VideoPlayerProps = {
  src: string;
  title: string;
};

export function VideoPlayer({ src, title }: VideoPlayerProps) {
  return (
    <div className="video-frame">
      <video controls playsInline preload="metadata" title={title}>
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    </div>
  );
}
