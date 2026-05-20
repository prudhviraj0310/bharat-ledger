export type ConnectorResult<T> = {
  source: string;
  retrievedAt: string;
  records: T[];
  warning?: string;
};

export async function fetchDataGovDataset<T>(resourceId: string): Promise<ConnectorResult<T>> {
  if (!process.env.DATA_GOV_API_KEY) {
    return {
      source: "data.gov.in",
      retrievedAt: new Date().toISOString(),
      records: [],
      warning: "DATA_GOV_API_KEY is not configured."
    };
  }

  const url = new URL("https://api.data.gov.in/resource/" + resourceId);
  url.searchParams.set("api-key", process.env.DATA_GOV_API_KEY);
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) throw new Error(`data.gov.in request failed: ${response.status}`);
  const payload = (await response.json()) as { records?: T[] };

  return {
    source: "data.gov.in",
    retrievedAt: new Date().toISOString(),
    records: payload.records ?? []
  };
}

export async function fetchGoogleFactCheck(query: string) {
  if (!process.env.GOOGLE_FACT_CHECK_API_KEY) {
    return {
      source: "Google Fact Check Tools API",
      retrievedAt: new Date().toISOString(),
      records: [],
      warning: "GOOGLE_FACT_CHECK_API_KEY is not configured."
    };
  }

  const url = new URL("https://factchecktools.googleapis.com/v1alpha1/claims:search");
  url.searchParams.set("key", process.env.GOOGLE_FACT_CHECK_API_KEY);
  url.searchParams.set("query", query);
  url.searchParams.set("languageCode", "en");

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Google Fact Check request failed: ${response.status}`);
  const payload = (await response.json()) as { claims?: unknown[] };

  return {
    source: "Google Fact Check Tools API",
    retrievedAt: new Date().toISOString(),
    records: payload.claims ?? []
  };
}

export async function fetchRedditSearch(query: string) {
  return {
    source: "Reddit API",
    retrievedAt: new Date().toISOString(),
    query,
    records: [],
    warning: "OAuth app credentials and moderation rules are required before production ingestion."
  };
}

export async function fetchLinkedInPublicAnalysis(query: string) {
  return {
    source: "LinkedIn public content",
    retrievedAt: new Date().toISOString(),
    query,
    records: [],
    warning:
      "LinkedIn ingestion should use approved APIs or compliant public embeds. Do not scrape private or authenticated content."
  };
}
