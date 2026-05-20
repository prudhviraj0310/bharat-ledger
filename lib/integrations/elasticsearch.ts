import { Client } from "@elastic/elasticsearch";

let client: Client | null = null;

export function getSearchClient() {
  if (!process.env.ELASTICSEARCH_URL) return null;
  if (!client) {
    client = new Client({ node: process.env.ELASTICSEARCH_URL });
  }
  return client;
}

export async function indexDocument(index: string, id: string, document: unknown) {
  const search = getSearchClient();
  if (!search) return { indexed: false, reason: "ELASTICSEARCH_URL is not configured" };
  await search.index({ index, id, document });
  return { indexed: true };
}
