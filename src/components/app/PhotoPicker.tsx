"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { Camera, Images, Trash2, X } from "lucide-react";
import { Badge } from "@/components/lv/bits";
import { removePhoto, savePhoto } from "@/lib/actions/profile";
import { AVATAR_MAX_LENGTH, AVATAR_SIZE } from "@/lib/avatar";

type Step = { at: "choose" } | { at: "camera" } | { at: "preview"; photo: string; from: "camera" | "gallery" };

/** The middle square of a picture as a small JPEG. Redrawing it also drops hidden data such as where it was taken. */
function toSquare(source: CanvasImageSource, width: number, height: number): string | null {
  const side = Math.min(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = AVATAR_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx || !side) return null;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, (width - side) / 2, (height - side) / 2, side, side, 0, 0, AVATAR_SIZE, AVATAR_SIZE);
  for (const quality of [0.85, 0.7, 0.5]) {
    const url = canvas.toDataURL("image/jpeg", quality);
    if (url.length <= AVATAR_MAX_LENGTH) return url;
  }
  return null;
}

/** The learner's picture; clicking it lets them take a photo, pick one from their device, or remove it. */
export function PhotoPicker({ name, avatarUrl }: { name: string; avatarUrl: string | null }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const phoneCamera = useRef<HTMLInputElement>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const [step, setStep] = useState<Step>({ at: "choose" });
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const stopCamera = useCallback(() => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, []);
  useEffect(() => stopCamera, [stopCamera]);

  const showStream = useCallback((el: HTMLVideoElement | null) => {
    video.current = el;
    if (el) el.srcObject = stream.current;
  }, []);

  const reset = () => {
    stopCamera();
    setStep({ at: "choose" });
    setError(null);
  };
  const close = () => dialog.current?.close();

  const openCamera = async () => {
    setError(null);
    // Without direct camera access (an address that isn't https), a phone can still open its own camera app.
    if (!navigator.mediaDevices?.getUserMedia) return phoneCamera.current?.click();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 720 } }, audio: false });
      // Closed while the browser was asking for permission.
      if (!dialog.current?.open) return s.getTracks().forEach((t) => t.stop());
      stopCamera();
      stream.current = s;
      setStep({ at: "camera" });
    } catch (e) {
      const reason = e instanceof DOMException ? e.name : "";
      setError(
        reason === "NotAllowedError"
          ? "Your browser blocked the camera. Allow it for this site, or choose a photo from your gallery."
          : reason === "NotFoundError"
            ? "We couldn't find a camera on this device. Choose a photo from your gallery instead."
            : "The camera didn't start. Another app may be using it. You can choose a photo from your gallery instead.",
      );
    }
  };

  const snap = () => {
    const v = video.current;
    const photo = v && toSquare(v, v.videoWidth, v.videoHeight);
    if (!photo) return setError("The camera isn't ready yet. Try again in a moment.");
    stopCamera();
    setError(null);
    setStep({ at: "preview", photo, from: "camera" });
  };

  const pick = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    setError(null);
    try {
      const image = await createImageBitmap(file);
      const photo = toSquare(image, image.width, image.height);
      image.close();
      if (!photo) throw new Error();
      // Closed while a large picture was loading.
      if (!dialog.current?.open) return;
      setStep({ at: "preview", photo, from: "gallery" });
    } catch {
      setError("We couldn't open that file. Choose a JPG, PNG or WebP photo.");
    }
  };

  const run = (action: () => Promise<{ ok?: true; error?: string }>) =>
    start(async () => {
      try {
        const r = await action();
        if (r.error) setError(r.error);
        else close();
      } catch {
        setError("We couldn't reach the server. Check your connection and try again.");
      }
    });

  return (
    <>
      <button type="button" className="photo-btn" aria-haspopup="dialog" aria-label="Change profile picture" title="Change profile picture" onClick={() => dialog.current?.showModal()}>
        <Badge name={name} size={96} src={avatarUrl} />
        <span className="photo-cam" aria-hidden>
          <Camera size={18} />
        </span>
      </button>

      <dialog ref={dialog} className="photo-dialog" aria-labelledby="photo-title" onClose={reset} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="photo-in">
          <div className="photo-head">
            <h2 id="photo-title">Profile picture</h2>
            <button type="button" className="photo-x" aria-label="Close" onClick={close}>
              <X size={22} aria-hidden />
            </button>
          </div>

          {step.at === "choose" && (
            <div className="photo-options">
              <button type="button" className="btn btn-lg" onClick={openCamera} disabled={pending}>
                <Camera size={20} aria-hidden /> Take a photo
              </button>
              <button type="button" className="btn btn-lg btn-ghost" onClick={() => gallery.current?.click()} disabled={pending}>
                <Images size={20} aria-hidden /> Choose from gallery
              </button>
              {avatarUrl && (
                <button type="button" className="link-btn photo-remove" onClick={() => run(removePhoto)} disabled={pending}>
                  <Trash2 size={15} aria-hidden /> {pending ? "Removing…" : "Remove picture"}
                </button>
              )}
            </div>
          )}

          {step.at === "camera" && (
            <>
              <video ref={showStream} className="photo-view mirrored" autoPlay playsInline muted aria-label="Camera preview" />
              <div className="photo-row">
                <button type="button" className="btn" onClick={snap}>
                  <Camera size={18} aria-hidden /> Take photo
                </button>
                <button type="button" className="btn btn-ghost" onClick={reset}>
                  Back
                </button>
              </div>
            </>
          )}

          {step.at === "preview" && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- a picture made in the browser */}
              <img src={step.photo} alt="Your new profile picture" className="photo-view" />
              <div className="photo-row">
                <button type="button" className="btn" onClick={() => run(() => savePhoto(step.photo))} disabled={pending}>
                  {pending ? "Saving…" : "Use this photo"}
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => (step.from === "camera" ? openCamera() : gallery.current?.click())} disabled={pending}>
                  {step.from === "camera" ? "Retake" : "Choose another"}
                </button>
              </div>
            </>
          )}

          {error && (
            <p className="photo-error" role="alert">
              {error}
            </p>
          )}
          <input ref={gallery} type="file" accept="image/*" hidden onChange={(e) => pick(e.currentTarget)} />
          <input ref={phoneCamera} type="file" accept="image/*" capture="user" hidden onChange={(e) => pick(e.currentTarget)} />
        </div>
      </dialog>
    </>
  );
}
