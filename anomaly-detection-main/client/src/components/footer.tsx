export default function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-base-100 text-base-content text-xs p-1 shadow-sm border-t border-base-200">
      <aside>
        <p>Copyright © {new Date().getFullYear()} - All right reserved by Facility Korat</p>
      </aside>
    </footer>
  );
}
