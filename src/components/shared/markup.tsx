type MarkupProps = {
  html: string;
};

/**
 * Temporary bridge for sections retained from the supplied HTML design.
 * display: contents keeps the wrapper from changing the original layout flow.
 */
export function Markup({ html }: MarkupProps) {
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />;
}
