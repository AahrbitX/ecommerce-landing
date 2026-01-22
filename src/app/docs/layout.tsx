import React from "react";

function DocsLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen pt-28">{children}</div>;
}

export default DocsLayout;
