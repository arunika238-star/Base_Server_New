interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: string;
  step?: string;
}

/** Komponen input form berlabel konsisten. */
export function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  min,
  step,
}: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        min={min}
        step={step}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
