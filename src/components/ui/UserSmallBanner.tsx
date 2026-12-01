import ImageViewer from "./file/ImageViewer";

type UserBanner = {
  url: string;
  handle: string;
  username?: string;
  onClick?: () => void;
  scale?: number;
  fontSize?: number;
};

function UserSmallBanner({
  url,
  handle,
  username,
  onClick,
  scale = 1,
  fontSize = 14,
}: UserBanner) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: `${12 * scale}px`,
        margin: `${10 * scale}px`,
        background: "#051857",
        padding: `${10 * scale}px`,
        border: `${1 * scale}px solid #2634f0`,
        borderRadius: `${13 * scale}px`,
        cursor: onClick ? "pointer" : "default",
        width: "fit-content",
        boxSizing: "border-box",
      }}
    >
      <ImageViewer url={url} shape="circle" size={40 * scale} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: `${2 * scale}px`,
        }}
      >
        <span
          style={{
            fontWeight: "bold",
            fontSize: `${fontSize * scale}px`,
            color: "white",
          }}
        >
          <span
            style={{
              color: "#eb7171",
              fontSize: `${(fontSize - 2) * scale}px`,
            }}
          >
            @
          </span>
          {handle}
        </span>

        {username && (
          <span
            style={{
              fontSize: `${11 * scale}px`,
              color: "#9fb3e8",
            }}
          >
            {username}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserSmallBanner;
