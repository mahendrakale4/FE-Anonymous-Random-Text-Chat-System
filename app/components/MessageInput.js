"use client";

import { useState } from "react";
import styles from "./MessageInput.module.css";

const MAX_LENGTH = 300;

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder={disabled ? "Not connected..." : "Type a message..."}
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_LENGTH))}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        maxLength={MAX_LENGTH}
        autoComplete="off"
      />
      <button className={styles.send} type="submit" disabled={disabled || !text.trim()}>
        Send
      </button>
    </form>
  );
}
