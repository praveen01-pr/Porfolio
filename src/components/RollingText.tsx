export function RollingText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`rolling-link ${className}`}>
      <span className="rolling-link-inner" data-text={text}>
        {text}
      </span>
    </span>
  );
}
