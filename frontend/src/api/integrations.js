import { request } from "./client";

/**
 * Replacements for base44's `integrations.Core` helpers.
 */

// Uploads a file and returns { file_url } — same shape base44 returned.
export async function UploadFile({ file }) {
  const formData = new FormData();
  formData.append("file", file);
  return request("/upload", { method: "POST", body: formData });
}

// Mock email sender. The backend just logs it (no real SMTP in this demo).
export async function SendEmail({ to, subject, body }) {
  return request("/email", {
    method: "POST",
    body: { to, subject, body },
  });
}

export const Core = { UploadFile, SendEmail };
