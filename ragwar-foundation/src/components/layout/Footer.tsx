export default function Footer() {
  return (
    <footer className="border-t py-8 text-center text-sm text-gray-600">
      <p>
        © {new Date().getFullYear()} Ragwar Foundation. All rights reserved.
      </p>
    </footer>
  );
}