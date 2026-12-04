import FileLoader from "./FileLoader";

type ImageViewerProps = {
  url: string;
  alt?: string;
  className?: string;
  shape?: "circle" | "square";
  size?: number;
};

function ImageViewer({
  url,
  alt = "Image",
  className,
  shape = "square",
  size = 150,
}: ImageViewerProps) {
  return (
    <FileLoader url={url}>
      {(fileUrl) => (
        <div
          style={{
            width: size,
            height: size,
            overflow: "hidden",
            borderRadius: shape === "circle" ? "50%" : "0",
            flexShrink: 0,
          }}
        >
          <img
            src={fileUrl}
            alt={alt}
            className={className}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      )}
    </FileLoader>
  );
}

export default ImageViewer;
