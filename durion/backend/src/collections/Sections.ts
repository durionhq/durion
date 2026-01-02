import type { CollectionConfig } from 'payload';

/**
 * Sections collection for article categorization
 */
export const Sections: CollectionConfig = {
  slug: 'sections',
  labels: {
    singular: 'Section',
    plural: 'Sections',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Section Name',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly identifier',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Section Description',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Display order in navigation',
      },
    },
  ],
};
