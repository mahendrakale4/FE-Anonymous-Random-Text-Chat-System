"use client";

import styles from "./Dashboard.module.css";

export default function Dashboard({ pairs, searching }) {
  return (
    <aside className={styles.panel}>
      <h2 className={styles.heading}>Live Lobby</h2>

      <section className={styles.section}>
        <h3 className={styles.subheading}>
          Active Chats
          <span className={styles.count}>{pairs.length}</span>
        </h3>
        {pairs.length === 0 ? (
          <p className={styles.empty}>No active chats</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User 1</th>
                <th></th>
                <th>User 2</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map((pair, i) => (
                <tr key={i}>
                  <td className={styles.userName}>{pair.user1}</td>
                  <td className={styles.arrow}>&#8596;</td>
                  <td className={styles.userName}>{pair.user2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className={styles.section}>
        <h3 className={styles.subheading}>
          Searching
          <span className={styles.count}>{searching.length}</span>
        </h3>
        {searching.length === 0 ? (
          <p className={styles.empty}>No one searching</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {searching.map((name, i) => (
                <tr key={i}>
                  <td className={styles.userName}>{name}</td>
                  <td className={styles.searchingBadge}>Looking for match...</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </aside>
  );
}
