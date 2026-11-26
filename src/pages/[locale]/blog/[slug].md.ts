import type { APIRoute, GetStaticPaths } from "astro";
import { posts } from "#src/core/content/entries.ts";

export const getStaticPaths = (async () =>
  (await posts()).map((post) => ({
    params: { locale: post.locale, slug: post.slug },
    props: { title: post.entry.data.title, description: post.entry.data.description, body: post.entry.body ?? "" },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(`# ${props.title}\n\n> ${props.description}\n\n${props.body.trim()}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
