"use client";

import { useSyncExternalStore } from "react";
import Loader from "./Loader";

const subscribe = () => () => {};

export default function Preloader() {
  // false during server render and hydration, then true in the browser
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-[opacity,visibility] duration-500 ${
        ready ? "invisible opacity-0" : "visible opacity-100"
      }`}>
      <Loader />

      <noscript>
        <style>{`[aria-hidden="false"].fixed { display: none; }`}</style>
      </noscript>
    </div>
  );
}
