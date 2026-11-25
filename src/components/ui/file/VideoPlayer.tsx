import FileLoader from "./FileLoader";

type VideoPlayerProps = {
  url: string;
  className?: String;
};

function VideoPlayer({ url, className }: VideoPlayerProps) {
  return (
    <FileLoader url={url}>{(fileUrl) => <video src={fileUrl} />}</FileLoader>
  );
}

export default VideoPlayer;
