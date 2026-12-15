import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const configuredTimeout = Number(import.meta.env.VITE_API_TIMEOUT);

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,

  timeout:
    Number.isFinite(configuredTimeout) && configuredTimeout > 0
      ? configuredTimeout
      : 10000,

  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");

    return headers;
  },
});

export const baseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    const status = result.error.status;

    if (import.meta.env.DEV) {
      switch (status) {
        case 401:
          console.warn("Unauthenticated request");
          break;

        case 403:
          console.warn("Access forbidden");
          break;

        case 404:
          console.warn("Resource not found");
          break;

        case 422:
          console.warn("Validation failed");
          break;

        case 429:
          console.warn("Too many requests");
          break;

        case 500:
          console.error("Internal server error");
          break;

        case "FETCH_ERROR":
          console.error("Network request failed");
          break;

        case "TIMEOUT_ERROR":
          console.error("Request timed out");
          break;

        case "PARSING_ERROR":
          console.error("Invalid API response");
          break;

        default:
          console.error("API request failed");
      }
    }
  }

  return result;
};
