"use client";

import styles from "./StatusBar.module.css";

const STATUS_CONFIG = {
  idle: { label: "Idle", className: "idle" },
  searching: { label: "Searching...", className: "searching" },
  connected: { label: "Connected", className: "connected" },
  disconnected: { label: "Partner disconnected", className: "disconnected" },
};

export default function StatusBar({ status, myName, partnerName }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.idle;

  let label = config.label;
  if (status === "connected" && myName && partnerName) {
    label = (
      <>
        <strong>{myName}</strong>
        {" is connected to "}
        <strong>{partnerName}</strong>
      </>
    );
  }

  return (
    <div className={`${styles.bar} ${styles[config.className]}`}>
      <span className={styles.dot} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
