import ReactSelect from "react-select";

import type { SelectProps } from "../../../../types/input.types";

import { SelectStyles } from "./styles";

function Select({
  id,
  name,
  label,
  placeholder,
  value,
  options,
  onChange,
  onBlur,
  error,
  required = false,
  disabled = false,
}: SelectProps) {
  const selectedOption =
    options.find((option) => option.value === value) ?? null;

  return (
    <SelectStyles $hasError={Boolean(error)}>
      <label htmlFor={id}>
        {label}
        {required && <span className="required-mark">*</span>}
      </label>

      <ReactSelect
        inputId={id}
        name={name}
        options={options}
        value={selectedOption}
        placeholder={placeholder}
        isDisabled={disabled}
        isSearchable={false}
        onChange={(option) => onChange(option?.value ?? "")}
        onBlur={onBlur}
        classNamePrefix="event-select"
        aria-invalid={Boolean(error)}
      />

      {error && <span className="field-error">{error}</span>}
    </SelectStyles>
  );
}

export default Select;
