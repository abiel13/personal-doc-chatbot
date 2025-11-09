"use server";

import { cookies } from "next/headers";

const baseUrl = process.env.NEXT_BASE_URL || "http://localhost:8081";

const parseErrorMessage = async (response: Response, fallback: string) => {
  try {
    const payload = await response.clone().json();
    return (
      payload?.message ||
      payload?.error ||
      payload?.description ||
      fallback
    );
  } catch {
    const text = await response.text();
    return text || fallback;
  }
};

export async function createUserDocument(formData: FormData, clerkId: string) {
  try {
    const response = await fetch(`${baseUrl}/upload-documents/${clerkId}`, {
      method: "POST",
      body: formData,
      cache: "no-store",
    });

    if (!response.ok) {
      const message = await parseErrorMessage(
        response,
        `Upload failed with status ${response.status}`
      );
      throw new Error(message);
    }

    return response.json();
  } catch (error: any) {
    throw new Error(error?.message || "Unexpected error uploading document.");
  }
}

export async function getUserDocuments() {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("user");

    if (!userCookie) {
      throw new Error("User not found");
    }

    const parsedUser = JSON.parse(userCookie.value);
    const userId = parsedUser?._id;

    if (!userId) {
      throw new Error("Invalid user data");
    }

    const response = await fetch(`${baseUrl}/documents/user/${userId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      const message = await parseErrorMessage(
        response,
        `Failed to fetch documents with status ${response.status}`
      );
      throw new Error(message);
    }

    return response.json();
  } catch (error: any) {
    throw new Error(error?.message || "Unexpected error fetching user documents.");
  }
}

export async function getDocumentById(documentId: string) {
  try {
    const response = await fetch(`${baseUrl}/documents/${documentId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      const message = await parseErrorMessage(
        response,
        `Failed to fetch document with status ${response.status}`
      );
      throw new Error(message);
    }

    return response.json();
  } catch (error: any) {
    throw new Error(error?.message || "Unexpected error fetching document.");
  }
}