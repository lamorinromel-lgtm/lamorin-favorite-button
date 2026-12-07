import Link from "next/link";
import LikèButton from "./like-button";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project page is broken!");
  }

  // 2-second demo delay to show the loading screen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <h1>{project.name}</h1>
      <p>{project.description}</p>

      <Link href="/projects">Back to Projects</Link>
    <LikeButton />
    </main>
  );
}