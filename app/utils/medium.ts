import Parser from 'rss-parser';

const parser = new Parser({
  customFields: {
    item: [
      ['content:encoded', 'content'],
      ['dc:creator', 'creator'],
      'guid',
      'categories',
    ],
  },
});

export interface MediumPost {
  title: string;
  link: string;
  pubDate: string;
  content: string;
  creator: string;
  categories: string[];
  guid: string;
}

// Cache mechanism for build time
let postsCache: {
  posts: MediumPost[];
  timestamp: number;
} | null = null;

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export async function getMediumPosts(): Promise<MediumPost[]> {
  // Check if we have valid cached data
  if (postsCache && Date.now() - postsCache.timestamp < CACHE_DURATION) {
    return postsCache.posts;
  }

  try {
    const feed = await parser.parseURL('https://medium.com/feed/@bhupinbaral.729');
    
    if (!feed.items || feed.items.length === 0) {
      throw new Error('No posts found in feed');
    }

    const posts = feed.items.map(item => ({
      title: item.title || '',
      link: item.link || '',
      pubDate: item.pubDate || '',
      // Use content:encoded for full content
      content: (item['content:encoded'] as string) || item.content || '',
      creator: item.creator || '',
      categories: Array.isArray(item.categories) ? item.categories : [],
      // Use item.guid if available, otherwise fallback to link
      guid: item.guid || item.link || ''
    })) as MediumPost[];

    // Update cache
    postsCache = {
      posts,
      timestamp: Date.now()
    };

    return posts;
  } catch (error) {
    console.error('Error fetching Medium posts:', error);
    throw new Error('Failed to fetch Medium posts');
  }
}

export async function getMediumPostByGuid(guid: string): Promise<MediumPost> {
  const posts = await getMediumPosts();
  const post = posts.find(post => post.guid === guid);
  
  if (!post) {
    throw new Error(`Post with GUID ${guid} not found`);
  }

  return post;
} 