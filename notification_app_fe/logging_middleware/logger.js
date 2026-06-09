import { BASE_URL, AUTH_TOKEN } from "./api.js";

export async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(`${BASE_URL}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message,
      }),
    });

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Logging failed:", error);
  }
}

