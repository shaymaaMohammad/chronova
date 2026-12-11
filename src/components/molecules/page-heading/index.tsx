import type { ReactNode } from "react";

import { PageHeadingStyles } from "./styles";

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}

function PageHeading({ eyebrow, title, description, aside }: PageHeadingProps) {
  return (
    <PageHeadingStyles>
      <div className="heading-content">
        <span className="eyebrow">{eyebrow}</span>

        <h1>{title}</h1>

        <p>{description}</p>
      </div>

      {aside && <div className="heading-aside">{aside}</div>}
    </PageHeadingStyles>
  );
}

export default PageHeading;
