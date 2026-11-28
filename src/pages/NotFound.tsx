import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center text-center">
      <p className="eyebrow justify-center">404</p>
      <h1 className="h-display mt-6 text-6xl sm:text-8xl">
        This scene was <span className="text-story">cut.</span>
      </h1>
      <p className="mt-6 max-w-md text-ash">The page you are looking for does not exist or has moved.</p>
      <div className="mt-10">
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
