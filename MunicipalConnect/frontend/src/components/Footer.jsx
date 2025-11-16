export default function Footer() {
  return (
    <footer className="bg-blue-800 text-gray-100 py-4 text-center mt-10">
      <p className="text-sm">
        © {new Date().getFullYear()} Municipal e-Governance Portal. All rights reserved.
      </p>
      <p className="text-xs mt-1">
        Designed & Developed by Team MNIT Jaipur
      </p>
    </footer>
  );
}
