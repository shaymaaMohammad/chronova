import type { InputProps } from "../../../../types/input.types";

import { InputStyles } from "./styles";

function InputComponent({
  id,
  name,
  type,
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
}: InputProps) {
  return (
    <InputStyles $hasError={Boolean(error)}>
      <label htmlFor={id}>
        {label}
        {required && <span className="required-mark">*</span>}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
      />

      {error && <span className="error-message">{error}</span>}
    </InputStyles>
  );
}

export default InputComponent;
