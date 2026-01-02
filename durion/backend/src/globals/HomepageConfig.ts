import type { GlobalConfig } from 'payload';

/**
 * Homepage configuration global
 * Allows editors to control featured stories and homepage layout
 */
export const HomepageConfig: GlobalConfig = {
  slug: 'homepage-config',
  label: 'Homepage Configuration',
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'heroSlug',
          type: 'relationship',
          relationTo: 'articles',
          required: true,
          label: 'Hero Story',
          admin: {
            width: '50%',
            description: 'Featured story displayed prominently',
          },
        },
        {
          name: 'heroPosition',
          type: 'select',
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Left Side', value: 'left' },
          ],
          defaultValue: 'full',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'secondaryStories',
      type: 'array',
      label: 'Secondary Stories (Top 6)',
      maxRows: 6,
      fields: [
        {
          name: 'article',
          type: 'relationship',
          relationTo: 'articles',
          required: true,
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Section Highlights',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'economyHighlight',
              type: 'relationship',
              relationTo: 'articles',
              admin: {
                width: '50%',
              },
            },
            {
              name: 'marketsHighlight',
              type: 'relationship',
              relationTo: 'articles',
              admin: {
                width: '50%',
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'businessHighlight',
              type: 'relationship',
              relationTo: 'articles',
              admin: {
                width: '50%',
              },
            },
            {
              name: 'kosovoHighlight',
              type: 'relationship',
              relationTo: 'articles',
              admin: {
                width: '50%',
              },
            },
          ],
        },
      ],
    },
  ],
};
