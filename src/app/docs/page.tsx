import Link from "next/link";
import React from "react";

function DocumentationPage() {
  return (
    <div className="pt-44">
      DocumentationPage
      <Link href={"/docs/migration"}>Migration Guide</Link>
    </div>
  );
}

export default DocumentationPage;
