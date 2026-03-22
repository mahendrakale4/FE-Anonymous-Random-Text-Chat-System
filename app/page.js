"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { io } from "socket.io-client";
import StatusBar from "./components/StatusBar";
import ChatWindow from "./components/ChatWindow";
import MessageInput from "./components/MessageInput";
import Dashboard from "./components/Dashboard";
import styles from "./page.module.css";

const BACKEND_URL = "https://anonymous-random-text-chat-system-9sqa.onrender.com";

export default function Home() {
  const [name, setName] = useState("");
  const [nameConfirmed, setNameConfirmed] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | searching | connected | disconnected
  const [messages, setMessages] = useState([]);
  const [partnerName, setPartnerName] = useState("");
  const [lobby, setLobby] = useState({ pairs: [], searching: [] });
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io(BACKEND_URL, { autoConnect: true });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("matched", (data) => {
      setPartnerName(data.partnerName || "Stranger");
      setStatus("connected");
      setMessages([
        { sender: "system", text: `You are now connected with ${data.partnerName || "Stranger"}.` },
      ]);
    });

    socket.on("message", (data) => {
      setMessages((prev) => [...prev, { sender: "partner", text: data.text }]);
    });

    socket.on("partner_disconnected", () => {
      setStatus("disconnected");
      setMessages((prev) => [
        ...prev,
        { sender: "system", text: "Partner disconnected." },
      ]);
      setPartnerName("");
    });

    socket.on("error_msg", (data) => {
      setMessages((prev) => [
        ...prev,
        { sender: "system", text: data.message },
      ]);
    });

    socket.on("search_cancelled", () => {
      setStatus("idle");
    });

    socket.on("chat_ended", () => {
      setStatus("idle");
      setPartnerName("");
    });

    socket.on("lobby_status", (data) => {
      setLobby(data);
    });

    return () => {
      socket.off("matched");
      socket.off("message");
      socket.off("partner_disconnected");
      socket.off("error_msg");
      socket.off("search_cancelled");
      socket.off("chat_ended");
      socket.off("lobby_status");
      socket.disconnect();
    };
  }, []);

  const handleSend = useCallback((text) => {
    const socket = socketRef.current;
    if (!socket) return;
    socket.emit("message", { text });
    setMessages((prev) => [...prev, { sender: "me", text }]);
  }, []);

  const handleStart = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    setStatus("searching");
    setMessages([]);
    setPartnerName("");
    socket.emit("start_search", { name });
  }, [name]);

  const handleEndChat = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    socket.emit("end_chat");
    setMessages([]);
    setPartnerName("");
    setStatus("idle");
  }, []);

  const handleSkip = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    socket.emit("skip");
    setMessages([]);
    setPartnerName("");
    setStatus("searching");
  }, []);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setNameConfirmed(true);
    }
  };

  if (!nameConfirmed) {
    return (
      <main className={styles.main}>
        <div className={styles.nameContainer}>
          <h1 className={styles.title}>Random Chat</h1>
          <p className={styles.subtitle}>Talk to strangers anonymously</p>
          <form className={styles.nameForm} onSubmit={handleNameSubmit}>
            <label className={styles.nameLabel} htmlFor="nameInput">
              Enter your display name
            </label>
            <input
              id="nameInput"
              className={styles.nameInput}
              type="text"
              placeholder="Your name..."
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 30))}
              maxLength={30}
              autoFocus
              autoComplete="off"
            />
            <button
              className={styles.startBtn}
              type="submit"
              disabled={!name.trim()}
            >
              Continue
            </button>
          </form>
        </div>
      </main>
    );
  }

  const isConnected = status === "connected";

  return (
    <main className={styles.main}>
      <div className={styles.layout}>
        <div className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>Random Chat</h1>
            <p className={styles.subtitle}>
              Chatting as <strong>{name}</strong>
            </p>
          </header>

          <StatusBar status={status} myName={name} partnerName={partnerName} />

          <ChatWindow messages={messages} partnerName={partnerName} />

          <MessageInput onSend={handleSend} disabled={!isConnected} />

          <div className={styles.controls}>
            {(status === "idle" || status === "disconnected") && (
              <button className={styles.startBtn} onClick={handleStart}>
                {status === "disconnected" ? "New Chat" : "Start Chat"}
              </button>
            )}

            {status === "searching" && (
              <button className={styles.endBtn} onClick={handleEndChat}>
                Cancel
              </button>
            )}

            {isConnected && (
              <>
                <button className={styles.endBtn} onClick={handleEndChat}>
                  End Chat
                </button>
                <button className={styles.skipBtn} onClick={handleSkip}>
                  Skip
                </button>
              </>
            )}
          </div>
        </div>

        <Dashboard pairs={lobby.pairs} searching={lobby.searching} />
      </div>
    </main>
  );
}
