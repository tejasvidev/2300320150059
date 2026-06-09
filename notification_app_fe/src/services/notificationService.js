import { BASE_URL, AUTH_TOKEN } from "../../logging_middleware/api.js";

export async function fetchNotifications(
  limit = 10,
  page = 1,
  type = ""
) {
  let url =
    `${BASE_URL}/notifications?limit=${limit}&page=${page}`;

  if (type) {
    url += `&notification_type=${type}`;
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${AUTH_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  return data.notifications || [];
}

