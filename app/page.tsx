"use client";

import { useEffect, useState } from "react";

type Item = {
  id: string;
  theme: string;
  subject: string;
  severity: number;
  status: string;
};

export default function Home() {
  const [data, setData] = useState<Item[]>([]);
  const [subject, setSubject] = useState<string>("全教科");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    fetch("/api/data")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  // ===== 絞り込み + 並び替え =====
  const filtered = data
    .filter((item) =>
      subject === "全教科" ? true : item.subject === subject
    )
    .sort((a, b) => {
      if (sortOrder === "asc") return a.severity - b.severity;
      return b.severity - a.severity;
    });

  return (
    <div className="container">
      <h1>過去問Checklist</h1>

      {/* ===== フィルターエリア ===== */}
      <div className="controls">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="全教科">全教科</option>
          <option value="FC">FC</option>
          <option value="MAC">MAC</option>
          <option value="MAT">MAT</option>
          <option value="FT">FT</option>
          <option value="CL">CL</option>
          <option value="AT">AT</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value as "asc" | "desc")
          }
        >
          <option value="desc">深刻度 降順</option>
          <option value="asc">深刻度 昇順</option>
        </select>
      </div>

      {/* ===== テーブル ===== */}
      <table className="table">
        <thead>
          <tr>
            <th>テーマ</th>
            <th>教科</th>
            <th>深刻度</th>
            <th>状態</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td>{item.theme}</td>

              {/* 教科バッジ */}
              <td>
                <span className={`badge subject-${item.subject}`}>
                  {item.subject}
                </span>
              </td>

              {/* 深刻度 */}
              <td
                style={{
                  color:
                    item.severity >= 5 ? "#ff4d4f" : "inherit",
                  fontWeight:
                    item.severity >= 5 ? "bold" : "normal",
                }}
              >
                {item.severity}
              </td>

              {/* 状態バッジ */}
              <td>
                <span className={`badge status-${item.status}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
