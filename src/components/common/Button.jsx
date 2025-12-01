export default function Button({
  children,
  className = "",
  type = "button",
  ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-primary/60 bg-primary ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
