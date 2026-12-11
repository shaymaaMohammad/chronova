import type { ChangeEvent, FocusEvent } from "react";

export interface InputOption {
  label: string;
  value: string;
}

export interface InputProps {
  id: string;
  name: string;
  type: "text" | "date" | "time";
  label: string;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
}

interface BaseInputProps {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  value: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface TextareaProps extends BaseInputProps {
  type: "textarea";
  rows?: number;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (event: FocusEvent<HTMLTextAreaElement>) => void;
}

export interface SelectProps extends BaseInputProps {
  type: "select";
  options: InputOption[];
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export type InputProviderProps = TextareaProps | SelectProps;
