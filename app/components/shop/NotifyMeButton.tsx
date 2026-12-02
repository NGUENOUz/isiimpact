"use client";

interface NotifyMeButtonProps {
  className?: string;
}

export function NotifyMeButton({ className }: NotifyMeButtonProps) {
  const handleClick = () => {
    const section = document.getElementById("newsletter");
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "center" });

    window.setTimeout(() => {
      const input = document.getElementById(
        "newsletter-email"
      ) as HTMLInputElement | null;
      input?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      Me prévenir
    </button>
  );
}
