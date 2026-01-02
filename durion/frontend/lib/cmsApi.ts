import axios, { AxiosInstance } from 'axios';
import type { Article, Author, Section, HomepageConfig, APIResponse } from '@/types/cms';

/**
 * CMS API client for fetching content from Payload CMS
 * Handles all REST API calls to the backend
 */

const API_URL = process.env.NEXT_PUBLIC_CMS_URL || 'http://localhost:3000';

const client: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
});

export const cmsApi = {
  // Articles
  articles: {
    // Get all published articles with optional filters
    async list(params: {
      page?: number;
      limit?: number;
      sort?: string;
      where?: Record<string, any>;
    } = {}) {
      const { data } = await client.get<APIResponse<Article>>('/articles', {
        params: {
          where: {
            status: { equals: 'published' },
            ...params.where,
          },
          sort: params.sort || '-publishedAt',
          page: params.page || 1,
          limit: params.limit || 10,
        },
      });
      return data;
    },

    // Get single article by slug
    async getBySlug(slug: string) {
      const { data } = await client.get<APIResponse<Article>>('/articles', {
        params: {
          where: {
            slug: { equals: slug },
            status: { equals: 'published' },
          },
        },
      });
      if (data.docs.length > 0) {
        return data.docs[0];
      }
      return null;
    },

    // Get articles by section
    async bySection(section: string, limit = 10) {
      const { data } = await client.get<APIResponse<Article>>('/articles', {
        params: {
          where: {
            'section.slug': { equals: section },
            status: { equals: 'published' },
          },
          sort: '-publishedAt',
          limit,
        },
      });
      return data;
    },

    // Get featured articles
    async featured(limit = 6) {
      const { data } = await client.get<APIResponse<Article>>('/articles', {
        params: {
          where: {
            featured: { equals: true },
            status: { equals: 'published' },
          },
          sort: '-publishedAt',
          limit,
        },
      });
      return data;
    },

    // Get breaking news articles
    async breaking(limit = 5) {
      const { data } = await client.get<APIResponse<Article>>('/articles', {
        params: {
          where: {
            breaking: { equals: true },
            status: { equals: 'published' },
          },
          sort: '-publishedAt',
          limit,
        },
      });
      return data;
    },
  },

  // Authors
  authors: {
    async list() {
      const { data } = await client.get<APIResponse<Author>>('/authors', {
        params: { limit: 100 },
      });
      return data.docs;
    },

    async getBySlug(slug: string) {
      const { data } = await client.get<APIResponse<Author>>('/authors', {
        params: {
          where: {
            slug: { equals: slug },
          },
        },
      });
      return data.docs[0] || null;
    },
  },

  // Sections
  sections: {
    async list() {
      const { data } = await client.get<APIResponse<Section>>('/sections', {
        params: {
          sort: 'order',
          limit: 100,
        },
      });
      return data.docs;
    },

    async getBySlug(slug: string) {
      const { data } = await client.get<APIResponse<Section>>('/sections', {
        params: {
          where: {
            slug: { equals: slug },
          },
        },
      });
      return data.docs[0] || null;
    },
  },

  // Homepage Configuration
  homepage: {
    async getConfig() {
      const { data } = await client.get<{ data: HomepageConfig }>(
        '/globals/homepage-config'
      );
      return data.data;
    },
  },
};

export default cmsApi;
