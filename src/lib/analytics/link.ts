const key = "bnc:study:v1";
export function pairing() {
  try {
    const url = new URL(location.href);
    const code = url.searchParams.get("session");
    if (code) {
      const token = url.hash.slice(1);
      if (!/^(P|ST)\d{2,3}$/.test(code) || !/^[a-f0-9-]{36}$/.test(token)) return;
      const next = code + ":" + token;
      if (sessionStorage.getItem(key) !== next) clearPair();
      sessionStorage.setItem(key, next);
      url.searchParams.delete("session");
      url.hash = "";
      history.replaceState(history.state, "", url);
    }
    const [saved, token] = (sessionStorage.getItem(key) ?? "").split(":");
    if (saved && token) return { code: saved, token };
  } catch { /* No optional logging without working tab storage. */ }
}

export function clearPair() {
  for (const name of [key, "bnc:study:draft", "bnc:study:history"]) sessionStorage.removeItem(name);
}
