type userInfo = {
  message: string;
  value: number;
  bgc?: string;
  bcc?: string;
};

function UserInfoBanner({ message, value, bgc = "#041c6b", bcc = "#106bbb" }: userInfo) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        margin: "10px",
        background: `${bgc}`,
        padding: "12px",
        border: `1px solid ${bcc}`,
        borderRadius: "13px",
        height: "20px",
      }}
    >
      <span style={{ fontSize: "15px" }}>
        <span style={{ fontSize: "15px" }}>{message}: </span>
        {value}
      </span>
    </div>
  );
}

export default UserInfoBanner;
