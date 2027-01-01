import { backupName } from "./file";

/** Fetches a new backup and hands it to the browser to save. False when that did not work. */
export async function saveBackup(date: string): Promise<boolean> {
  try {
    const response = await fetch("/api/backup", { cache: "no-store" });
    if (!response.ok) return false;
    const blob = await response.blob();
    // A file that broke off on the way is worse than none.
    JSON.parse(await blob.text());
    const file = new File([blob], backupName(date), { type: "application/json" });
    // An app on the home screen of an iPhone cannot download, but it can share with "Save to Files".
    const standalone = window.matchMedia("(display-mode: standalone)").matches && window.matchMedia("(pointer: coarse)").matches;
    if (standalone && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return true;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return false;
      }
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    return true;
  } catch {
    return false;
  }
}

/** Smaller than Vercel's limit for one request, whatever the size of the file. */
export async function compress(text: string): Promise<Blob> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Response(stream).blob();
}
