"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiBurst() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    setSize({ width: window.innerWidth, height: window.innerHeight });
    const timer = setTimeout(() => setSize(null), 7000);
    return () => clearTimeout(timer);
  }, []);

  return size && <Confetti {...size} recycle={false} />;
}
