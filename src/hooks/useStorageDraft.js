import { useCallback, useEffect, useRef } from "react";
import { deleteStorageFiles } from "@/services/storageService";

/**
 * Keeps Storage in step with the database while a form is being edited.
 *
 * - track(path):  call for every file uploaded while editing.
 * - commit(saved, previous): call right after the database save succeeded.
 *     Removes files that were replaced or cleared (in `previous` but not in `saved`)
 *     and uploads that were superseded before saving (tracked but not in `saved`).
 * - discard(): call when editing is cancelled. Removes everything uploaded in this session.
 *     Also runs automatically when the component unmounts with unsaved uploads.
 */
export const useStorageDraft = () => {
  const uploads = useRef(new Set());

  const track = useCallback((path) => {
    if (path) uploads.current.add(path);
  }, []);

  const commit = useCallback(async (savedValues = [], previousValues = []) => {
    const keep = new Set(savedValues.filter(Boolean));
    const stale = [
      ...previousValues.filter((v) => v && !keep.has(v)),
      ...[...uploads.current].filter((v) => !keep.has(v)),
    ];
    uploads.current = new Set();
    await deleteStorageFiles(stale);
  }, []);

  const discard = useCallback(async () => {
    const pending = [...uploads.current];
    uploads.current = new Set();
    await deleteStorageFiles(pending);
  }, []);

  useEffect(() => {
    const ref = uploads;
    return () => {
      const pending = [...ref.current];
      ref.current = new Set();
      if (pending.length) deleteStorageFiles(pending);
    };
  }, []);

  return { track, commit, discard };
};
