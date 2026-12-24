import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <PageHeader title="Page Not Found" intro="The page you are looking for does not exist or has moved.">
      <Button asChild size="lg">
        <Link href="/">Back to Home</Link>
      </Button>
    </PageHeader>
  );
}
