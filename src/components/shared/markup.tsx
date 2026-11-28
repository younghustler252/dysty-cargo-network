type MarkupProps = {
  html: string;
};

/** Renders a preserved section of the original DYSTY HTML during the staged React refactor. */
export function Markup({ html }: MarkupProps) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
