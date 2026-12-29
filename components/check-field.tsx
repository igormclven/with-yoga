"use client";

import { useId } from "react";

export function CheckField({
  label,
  checked,
  onChange,
  helper,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  helper?: string;
}) {
  const id = useId();
  const helperId = helper ? `${id}-helper` : undefined;

  return (
    <div className="check-field">
      <label className="check-field-label" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-describedby={helperId}
        />
        <span className="check-field-box" aria-hidden="true" />
        <span>{label}</span>
      </label>
      {helper ? (
        <span id={helperId} className="field-help check-field-help">
          {helper}
        </span>
      ) : null}
    </div>
  );
}
