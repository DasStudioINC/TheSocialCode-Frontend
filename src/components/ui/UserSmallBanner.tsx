import ImageViewer from "./file/ImageViewer";

type UserBanner = {
  url: string;
  handle: string;
  username: string;
};

function UserSmallBanner({ url, handle, username }: UserBanner) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        margin: "10px",
        background: "#051857",
        padding: "10px",
        border: "1px solid #2634f0",
        borderRadius: "13px",
      }}
    >
      <ImageViewer url={url} shape="circle" size={40} />

      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <span style={{ fontWeight: "bold", fontSize: "14px", color: "white" }}>
          <span style={{ color: "#eb7171", fontSize: "10px" }}>@</span>
          {handle}
        </span>

        <span style={{ fontSize: "11px", color: "#9fb3e8" }}>{username}</span>
      </div>
    </div>
  );
}

export default UserSmallBanner;
