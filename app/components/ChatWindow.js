"use client";

import { useRef, useEffect } from "react";
import styles from "./ChatWindow.module.css";

export default function ChatWindow({ messages, partnerName }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className={styles.window}>
        <p className={styles.empty}>No messages yet. Say hello!</p>
        <div ref={bottomRef} />
      </div>
    );
  }

  return (
    <div className={styles.window}>
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`${styles.bubble} ${
            msg.sender === "me"
              ? styles.me
              : msg.sender === "system"
              ? styles.system
              : styles.partner
          }`}
        >
          <span className={styles.label}>
            {msg.sender === "me" ? "You" : msg.sender === "system" ? "" : (partnerName || "Stranger")}
          </span>
          <span className={styles.text}>{msg.text}</span>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
