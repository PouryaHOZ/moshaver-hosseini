import 'server-only';

export const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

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
  persianDate?: string;
  // Add comments to Weblog interface
  comments?: Comment[];
}

// New Comment Interface
export interface Comment {
  id: number;
  authorName: string;
  email?: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  isApproved?: boolean; // Added isApproved field
  weblog?: { id: number; slug: string }; // Relation to Weblog
  parentComment?: { id: number }; // For nested comments
  replies?: Comment[]; // For nested comments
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
  } catch (error) {
    console.error('Error fetching weblogs:', error);
    return [];
  }
}

export async function getWeblog(slug: string): Promise<Weblog | null> {
  try {
    const response = await fetchStrapiData<{ data: Weblog[] }>(
      `/weblogs?filters[slug][$eq]=${slug}&populate=*`
    );
    return response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error(`Error fetching weblog with slug ${slug}:`, error);
    return null;
  }
}
