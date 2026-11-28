export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-8 sm:flex-row sm:items-baseline sm:justify-between sm:px-8">
        <p className="label">© 2026 Muhammad Arifudin Yazid Ata</p>
        <p className="label">
          Set in Newsreader, Geist &amp; Geist Mono —{" "}
          <a
            href="https://github.com/foxsys1/Portofolio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink transition-colors duration-150 hover:text-accent"
          >
            source
          </a>
        </p>
      </div>
    </footer>
  );
}
