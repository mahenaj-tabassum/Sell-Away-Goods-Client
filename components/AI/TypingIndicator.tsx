import AssistantAvatar from "./AssistantAvatar";

export default function TypingIndicator() {
  return (
    <div role="status" aria-live="polite" className="flex items-end gap-2">
      <AssistantAvatar />
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-card px-4 py-3.5 ring-1 ring-border">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{ animationDelay: `${i * 150}ms` }}
            className="size-2 animate-bounce rounded-full bg-primary/60 motion-reduce:animate-pulse"
          />
        ))}
        <span className="sr-only">The assistant is typing</span>
      </div>
    </div>
  );
}
