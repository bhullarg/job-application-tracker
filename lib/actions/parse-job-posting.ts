"use server";

import { getSession } from "../auth/auth";
import {
  extractJobFromPosting,
  MAX_POSTING_CHARS,
  type ExtractedJob,
} from "../ai/extract-job";

export async function parseJobPosting(
  posting: string,
): Promise<{ data?: ExtractedJob; error?: string }> {
  const session = await getSession();

  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  const text = posting?.trim() ?? "";
  if (text.length < 50) {
    return { error: "Paste the full job posting first." };
  }
  if (text.length > MAX_POSTING_CHARS) {
    return { error: "That posting is too long. Paste just the job description." };
  }

  try {
    const data = await extractJobFromPosting(text);
    return { data };
  } catch (err) {
    console.error("parseJobPosting failed:", err);
    return { error: "Couldn't read that posting. Try again or fill it in by hand." };
  }
}
