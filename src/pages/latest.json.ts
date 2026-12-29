import type { APIRoute } from 'astro';
import manifest from '../../latest.json?raw';

// PCアプリからも参照されるため、公開済みのキーや日付の書式を含めて原文を配信する。
export const GET: APIRoute = () =>
  new Response(manifest, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
