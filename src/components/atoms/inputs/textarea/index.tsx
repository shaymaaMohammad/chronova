import type { TextareaProps } from "../../../../types/input.types";

import { TextareaStyles } from "./styles";

function Textarea({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
  rows = 4,
}: TextareaProps) {
  return (
    <TextareaStyles $hasError={Boolean(error)}>
      <label htmlFor={id}>
        {label}
        {required && <span className="required-mark">*</span>}
      </label>

      <textarea
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        disabled={disabled}
        aria-invalid={Boolean(error)}
      />

      {error && <span className="field-error">{error}</span>}
    </TextareaStyles>
  );
}

export default Textarea;
