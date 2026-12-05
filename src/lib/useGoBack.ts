import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * "Back" that returns to wherever the visitor came from inside the site, and
 * falls back to `fallback` when the page was opened directly (shared link,
 * new tab), where history.back() would leave the site or do nothing.
 * React Router keeps its own history index in history.state.idx.
 */
export const useGoBack = (fallback: string) => {
  const navigate = useNavigate();
  return useCallback(() => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (idx > 0) navigate(-1);
    else navigate(fallback);
  }, [navigate, fallback]);
};
