import { createContext, useCallback, useContext, useEffect, useState } from "react";

const RouterContext = createContext({ path: "/", navigate: () => {} });

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToHash(hash) {
  if (!hash || hash === "#") return;
  const id = decodeURIComponent(hash.replace("#", ""));
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const samePath = nextPath === normalizePath(window.location.pathname);

    if (samePath) {
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      scrollToHash(url.hash);
      return;
    }

    window.history.pushState({}, "", url.pathname + url.search + url.hash);
    setPath(nextPath);
    window.scrollTo(0, 0);
    if (url.hash) {
      window.requestAnimationFrame(() => scrollToHash(url.hash));
    }
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  const isInternal = typeof to === "string" && to.startsWith("/");

  const handleClick = (event) => {
    onClick?.(event);
    if (!isInternal || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
