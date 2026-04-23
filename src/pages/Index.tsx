import React, { useState, useCallback } from "react";
import CountdownPage from "@/components/CountdownPage";
import SurprisePage from "@/components/SurprisePage";

const TARGET_DATE = new Date("2026-04-24T00:00:00").getTime();

const Index: React.FC = () => {
  // Date.now() >= TARGET_DATE
  const [unlocked, setUnlocked] = useState(Date.now() >= TARGET_DATE); // Testing mode: always unlocked
  const handleComplete = useCallback(() => setUnlocked(true), []);

  if (!unlocked) {
    return <CountdownPage onComplete={handleComplete} />;
  }
  return <SurprisePage />;
};

export default Index;
