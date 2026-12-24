// Opens in a new tab so a partly filled form is not lost.
export function PrivacyNotice({ className = "" }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      By sending this form, you agree to our{" "}
      <a href="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-link underline underline-offset-2" data-testid="link-privacy-notice">
        Privacy Policy
      </a>
      .
    </p>
  );
}
