export async function loader() {
  throw new Response("Not found", { status: 404 });
}

export default function NotFound() {
  return <div>Not Found</div>;
}