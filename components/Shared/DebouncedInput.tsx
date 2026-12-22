"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";

type Props = Omit<React.ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onValueChange: (value: string) => void;
  delay?: number;
};

export default function DebouncedInput({
  value,
  onValueChange,
  delay = 400,
  ...props
}: Props) {
  const [local, setLocal] = useState(value);
  const debounced = useDebounce(local, delay);
  const last = useRef(value); // last value known to both the input and the parent

  useEffect(() => {
    if (debounced !== last.current) {
      last.current = debounced;
      onValueChange(debounced);
    }
  }, [debounced, onValueChange]);

  useEffect(() => {
    if (value !== last.current) {
      last.current = value;
      setLocal(value);
    }
  }, [value]);

  return (
    <Input
      {...props}
      value={local}
      onChange={(e) => setLocal(e.target.value)}
    />
  );
}
