"use client";
import { useRef, useState } from "react";
export function useMfaRequest<Args extends unknown[], Result>(request: (...args: Args) => Promise<Result>) {
  const active = useRef(false);
  const [isLoading, setLoading] = useState(false);
  async function run(...args: Args): Promise<Result> {
    if (active.current) throw { status: 409 };
    active.current = true;
    setLoading(true);
    try { return await request(...args); }
    finally { active.current = false; setLoading(false); }
  }
  return [run, { isLoading }] as const;
}
