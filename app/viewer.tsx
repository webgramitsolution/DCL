"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Box, X } from "lucide-react";
import { pages } from "./data";
const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <p>Loading 3D view…</p>,
});
export default function Viewer({ i }: { i: number }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [show, set] = useState(false);
  return (
    <>
      <button
        className="view3"
        onClick={() => {
          set(true);
          modal.current?.showModal();
        }}
      >
        <Box size={16} />
        Explore in 3D
      </button>
      <dialog
        ref={modal}
        className="device-dialog"
        aria-label={pages[i][1] + " conceptual 3D view"}
        onClose={() => set(false)}
      >
        <div>
          <strong>{pages[i][1]}</strong>
          <button
            aria-label="Close 3D view"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        {show && <Scene i={i} />}
      </dialog>
    </>
  );
}
