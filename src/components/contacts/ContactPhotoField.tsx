"use client";

import Image from "next/image";
import { ImagePlus, Trash2 } from "lucide-react";
import { useId, useState } from "react";

const MAX_PHOTO_SIZE = 2 * 1024 * 1024;
const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ContactPhotoField({
  initialPhoto,
}: {
  initialPhoto?: string | null;
}) {
  const inputId = useId();
  const [photo, setPhoto] = useState(initialPhoto ?? "");
  const [error, setError] = useState<string | null>(null);

  function handlePhotoChange(file?: File) {
    if (!file) return;

    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setError("Photo must be 2 MB or smaller.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
        setError(null);
      }
    };

    reader.onerror = () => {
      setError("Could not read that image. Please try another.");
    };

    reader.readAsDataURL(file);
  }

  return (
    <fieldset className="space-y-4">
      <legend className="sr-only">Profile photo</legend>

      <div className="border-b border-hairline pb-2">
        <h2 className="font-display text-sm font-semibold text-foreground">
          Profile photo
        </h2>
        <p className="text-[13px] text-muted-foreground">
          Add a photo so this contact is easy to recognize.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-hairline bg-muted">
          {photo ? (
            <Image
              src={photo}
              alt="Contact photo preview"
              fill
              unoptimized
              className="aspect-square object-cover"
            />
          ) : (
            <ImagePlus
              className="h-7 w-7 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <label
              htmlFor={inputId}
              className="inline-flex cursor-pointer items-center justify-center rounded-md border border-hairline bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <ImagePlus className="mr-2 h-4 w-4" aria-hidden="true" />
              {photo ? "Change photo" : "Choose photo"}
            </label>

            {photo ? (
              <button
                type="button"
                onClick={() => {
                  setPhoto("");
                  setError(null);
                }}
                className="inline-flex items-center justify-center rounded-md border border-hairline bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Remove
              </button>
            ) : null}
          </div>

          <p className="text-xs text-muted-foreground">
            JPEG, PNG, or WebP. Maximum 2 MB.
          </p>

          {error ? (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      </div>

      <input
        id={inputId}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => handlePhotoChange(event.target.files?.[0])}
      />

      <input type="hidden" name="photo" value={photo} />
    </fieldset>
  );
}