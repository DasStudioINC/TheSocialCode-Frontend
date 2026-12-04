import type { CSSProperties } from "react";

type Props = {
  subscriptionType: "BASIC" | "PREMIUM" | string;
};

const subscriptionStyles: Record<string, CSSProperties> = {
  BASIC: {
    backgroundColor: "#e0e0e0",
    color: "black",
    borderRadius: "4px",
    padding: "4px",
    fontSize: "0.8rem",
    fontWeight: "bold",
    border: "1px solid #000000",
  },
  PREMIUM: {
    backgroundColor: "#000000",
    color: "Gold",
    borderRadius: "4px",
    padding: "4px",
    fontSize: "0.8rem",
    fontWeight: "bold",
    border: "1px solid Gold",
  },
};

export const SubscriptionBadge = ({ subscriptionType }: Props) => {
  return (
    <span className="badge" style={subscriptionStyles[subscriptionType]}>
      {subscriptionType}
    </span>
  );
};
