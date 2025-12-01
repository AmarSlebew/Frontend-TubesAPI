export default function TextInput({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <label className="block text-sm text-mist/80">
      <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-mist/50">
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-white/8 bg-white/3 px-4 py-3 text-sm text-mist placeholder:text-mist/50 focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/20"
      />
    </label>
  );
}
