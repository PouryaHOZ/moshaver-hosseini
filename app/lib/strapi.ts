import 'server-only';

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

interface StrapiImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: Record<string, unknown>;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface Weblog {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  thumbnail?: { url: string } | null;
}

export async function fetchStrapiData<T>(path: string): Promise<T> {
  const requestUrl = `${STRAPI_API_URL}${path}`;
  const response = await fetch(requestUrl);
  const data = await response.json();
  return data;
}

export async function getWeblogs(): Promise<Weblog[]> {
  try {
    const response = await fetchStrapiData<{ data: Weblog[] }>(
      '/weblogs?populate[thumbnail][fields][0]=url&fields[0]=title&fields[1]=slug&fields[2]=content&fields[3]=publishedAt&sort[0]=publishedAt:desc'
    );
    return response.data || [];
  } catch {
    // console.error('Error fetching weblogs:', error);
    return [];
  }
}

export async function getWeblog(slug: string): Promise<Weblog | null> {
  try {
    const response = await fetchStrapiData<{ data: Weblog[] }>(
      `/weblogs?filters[slug][$eq]=${slug}&populate=*`
    );
    return response.data.length > 0 ? response.data[0] : null;
  } catch {
    // console.error(`Error fetching weblog with slug ${slug}:`, error);
    return null;
  }
}
