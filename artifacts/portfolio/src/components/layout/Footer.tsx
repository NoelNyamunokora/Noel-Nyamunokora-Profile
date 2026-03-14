export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-card py-12">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold font-display tracking-tighter text-foreground">
            NN<span className="text-primary">.</span>
          </span>
          <span className="text-muted-foreground text-sm border-l border-border pl-4 ml-2">
            © {currentYear} Noel Nyamunokora. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
