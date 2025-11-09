"use server";

const baseurl = process.env.NEXT_BASE_URL || "http://localhost:8081";
console.log(baseurl);

export async function createUserDocument(formData: FormData, clerkId: string) {
  try {
    const uploadUrl = `${baseurl}/upload-documents/${clerkId}`;

    const response = await fetch(uploadUrl, {
      method: "POST",
      body: formData,
      cache: "no-store",
    });

    if (!response.ok) {
      let message = `Upload failed with status ${response.status}`;
      try {
        const payload = await response.json();
        message =
          payload?.message ||
          payload?.error ||
          payload?.description ||
          message;
      } catch {
        const text = await response.text();
        if (text) {
          message = text;
        }
      }
      throw new Error(message);
    }

    const data = await response.json();
    console.log(JSON.parse(JSON.stringify(data)));
    return JSON.parse(JSON.stringify(data));
  } catch (error: any) {
    console.error("Document upload failed:", error);
    throw new Error(error?.message || "Unexpected error uploading document.");
  }
}

