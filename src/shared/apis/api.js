import { API_BASE_URL } from "../config/config";

const parseResponse = async (response) => {
  const body = await response.text();
  if (!body) {
    return null;
  }

  try {
    return JSON.parse(body);
  } catch (error) {
    if (response.headers.get("content-type")?.includes("application/json")) {
      throw error;
    }
    return body;
  }
};

const request = async (path, options) => {
  const response = await fetch(`${API_BASE_URL}/${path.replace(/^\/+/, "")}`, options);
  const data = await parseResponse(response);

  if (!response.ok) {
    const message =
      (typeof data === "object" && data !== null && data.message) ||
      (typeof data === "string" && data) ||
      `Request failed (${response.status}).`;
    throw new Error(message);
  }

  return data;
};

export const get = (path) =>
  request(path, {
    method: "GET",
  });

export const post = (path, body) =>
  request(path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
