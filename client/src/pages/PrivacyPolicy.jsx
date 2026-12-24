import { PageHeader } from "@/components/PageHeader";
import { CONTACT_EMAIL } from "@/lib/submitEnquiry";
import { intro, lastUpdated, sections } from "@/lib/privacyPolicy";

const linkClass = "font-medium text-link underline underline-offset-2 break-words";

function Block({ block }) {
  switch (block.type) {
    case "h3":
      return <h3 className="pt-2 text-lg font-semibold">{block.text}</h3>;
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground marker:text-primary">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "link":
      return <p><a href={block.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{block.href}</a></p>;
    case "email":
      return <p className="text-muted-foreground">Email: <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></p>;
    default:
      return <p className="leading-relaxed text-muted-foreground">{block.text}</p>;
  }
}

const Blocks = ({ blocks }) => blocks.map((block, i) => <Block key={i} block={block} />);

export default function PrivacyPolicy() {
  return (
    <div>
      <PageHeader label="Legal" title="Privacy Policy" intro={`Last Updated: ${lastUpdated}`} />
      <div className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Privacy Policy sections" className="hidden lg:block sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto">
          <p className="mb-3 px-3 font-semibold">On this page</p>
          <ol className="border-l border-border text-sm">
            {sections.map(({ id, number, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="block px-3 py-1.5 text-muted-foreground hover:text-primary transition-colors">
                  {number}. {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-3xl space-y-12" data-testid="privacy-policy-content">
          <div className="space-y-4"><Blocks blocks={intro} /></div>
          {sections.map(({ id, number, title, blocks }) => (
            <section key={id} id={id} className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[hsl(var(--brand-navy))]">{number}. {title}</h2>
              <Blocks blocks={blocks} />
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
