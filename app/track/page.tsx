"use client";
import { useEffect, useState } from "react";

export default function TrackPage() {
  // 🔥 SET YOUR START TIME HERE
  const startTime = new Date("2026-04-21T10:21:00");
  const endTime = new Date(startTime.getTime() + 72 * 60 * 60 * 1000);

  const [timeLeft, setTimeLeft] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalSeconds = 72 * 60 * 60;
  
    setTimeLeft(totalSeconds);
  
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
  
        const newTime = prev - 1;
  
        const percent = ((totalSeconds - newTime) / totalSeconds) * 100;
        setProgress(percent);
  
        return newTime;
      });
    }, 1000);
  
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <main style={{
      background: "#f4f6f9",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <div style={{
        maxWidth: "850px",
        margin: "auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>

        {/* HEADER */}
        <h1 style={{ color: "#0a2a66", marginBottom: "5px" }}>
          Bank of <span style={{ color: "#e31837" }}>America</span>
        </h1>
        <hr style={{ marginBottom: "20px" }} />

        <h2 style={{ marginBottom: "5px" }}>
          Transfer Confirmation (International)
        </h2>
        <p style={{ color: "#555" }}>
          Sent on April 21, 2026 at 10:21 AM
        </p>

        {/* AMOUNT BOX */}
        <div style={{
          marginTop: "20px",
          padding: "20px",
          background: "#f0f2f5",
          borderRadius: "8px"
        }}>
          <h3>Amount Sent (Converted AUD)</h3>
          <h1 style={{ color: "#0a2a66" }}>$310,000.00</h1>

          <p>
            <strong>Status:</strong>{" "}
            <span style={{
              background: "#dbeafe",
              padding: "4px 8px",
              borderRadius: "5px"
            }}>
              Processing - Available in 72 Hours
            </span>
          </p>

          {/* ⏳ COUNTDOWN */}
          <h2 style={{ marginTop: "10px" }}>
            {hours}h {minutes}m {seconds}s
          </h2>

          {/* 📊 PROGRESS BAR */}
          <div style={{
            marginTop: "10px",
            height: "10px",
            background: "#ddd",
            borderRadius: "5px",
            overflow: "hidden"
          }}>
            <div style={{
              width: progress + "%",
              height: "100%",
              background: "#002a5c",
              transition: "width 1s linear"
            }} />
          </div>
        </div>

        {/* DETAILS */}
        <div style={{ marginTop: "30px", lineHeight: "1.8" }}>
          <p><strong>From:</strong> Olivia Grace<br/>Checking ****4920</p>

          <p><strong>To:</strong><br/>
            M C Allen<br/>
            118876770<br/>
            Bendigo Bank Australia<br/>
            External Account
          </p>

          <p><strong>Transaction Type:</strong> Outbound Wire Transfer (International)</p>

          <p><strong>Transfer Date:</strong> April 21, 2026</p>

          <p><strong>Expected Funds Availability:</strong> April 24, 2026 (72h)</p>

          <p><strong>Reference Number:</strong> BOFA-INTL-TXN-9988110234</p>
        </div>

        {/* FOOTER */}
        <div style={{
          marginTop: "30px",
          fontSize: "12px",
          color: "#777"
        }}>
          Bank of America, N.A. Member FDIC. Equal Housing Lender<br/>
          © 2026 Bank of America Corporation. All rights reserved.
        </div>

      </div>
    </main>
  );
}