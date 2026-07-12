import React from "react";

const Footer = () => (
  <footer className="bg-ink text-surface mt-16">
    <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col sm:flex-row justify-between gap-4">
      <p>&copy; {new Date().getFullYear()} Shopfront. MERN Stack Assignment Project.</p>
      <p className="opacity-70">Built with React, Node.js, Express &amp; MongoDB.</p>
    </div>
  </footer>
);

export default Footer;
