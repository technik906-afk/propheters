export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-unit p-margin-mobile mb-16 text-center bg-surface-container-lowest border-t border-outline-variant">
      <p className="font-label-mono text-label-mono text-outline uppercase">
        © {new Date().getFullYear()} THE PROPHETERS
      </p>
    </footer>
  )
}
