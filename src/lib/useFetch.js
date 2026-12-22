"use client";

import { useEffect, useState } from "react";
import { api } from "./api";

// Loads data from our API and tracks loading / error, so every page can show
// the right state. Call reload() after a change to fetch fresh data.
export function useFetch(path) {
  const [version, setVersion] = useState(0);
  const key = `${path}#${version}`; // changes when the URL changes or on reload()
  const [result, setResult] = useState({ key: null, data: null, error: "" });

  useEffect(() => {
    // If the user types fast, an old slow response must not replace a newer one.
    let ignore = false;
    api(path)
      .then((data) => !ignore && setResult({ key, data, error: "" }))
      .catch((err) => !ignore && setResult({ key, data: null, error: err.message }));
    return () => {
      ignore = true;
    };
  }, [path, key]);

  return {
    data: result.data,
    error: result.error,
    loading: result.key !== key, // no answer yet for the current request
    reload: () => setVersion((v) => v + 1),
  };
}
