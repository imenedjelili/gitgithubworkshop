interface CodeBlockProps {
  code: string;
  language?: string;
}

export const CodeBlock = ({ code, language = "bash" }: CodeBlockProps) => {
  return (
    <div className="relative w-full max-w-2xl">
      <div className="absolute inset-0 bg-primary/5 blur-xl" />
      <div className="relative bg-card border-2 border-primary/30 rounded-lg overflow-hidden glow-mystical">
        <div className="bg-muted px-4 py-2 border-b border-primary/20 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-accent/60" />
            <div className="w-3 h-3 rounded-full bg-primary/60" />
          </div>
          <span className="text-xs font-body text-muted-foreground ml-2">{language}</span>
        </div>
        <pre className="p-6 overflow-x-auto">
          <code className="text-primary font-mono text-lg leading-relaxed">
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
};
