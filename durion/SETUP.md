# Setup Guide

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update the following variables:
     - `DATABASE_URI`: PostgreSQL connection string (e.g., `postgresql://user:password@localhost:5432/durion_newspaper`)
     - `PAYLOAD_SECRET`: Generate a secure random string (e.g., use `openssl rand -base64 32`)
     - `NEXT_PUBLIC_SERVER_URL`: Set to `http://localhost:3000` for development

3. **Set Up Database**
   - Create a PostgreSQL database
   - Update `DATABASE_URI` in `.env` with your connection details

4. **Generate Types and Run Migrations**
   ```bash
   npm run payload:generate
   npm run payload:migrate
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Admin Dashboard: http://localhost:3000/admin

## First-Time Admin Setup

1. Navigate to http://localhost:3000/admin
2. Create your first admin user
3. Start creating content:
   - Create Authors
   - Create Sections
   - Create Tags
   - Create Articles

## Creating Your First Article

1. Go to Admin Dashboard → Articles → Create New
2. Fill in:
   - Headline (required)
   - Dek (subheadline, optional)
   - Body (use the rich text editor)
   - Featured Image (optional)
   - Author (select from existing authors)
   - Section (select from existing sections)
   - Tags (optional, select multiple)
   - Status: Set to "Published" to make it visible
   - Published Date: Set the publication date/time
   - Featured Story: Check if you want it on homepage
   - Homepage Order: Lower numbers appear first (optional)

## Homepage Configuration

- Articles marked as "Featured Story" will appear in the featured section
- Use "Homepage Order" to control the order of featured articles
- Latest published articles automatically appear in the "Latest News" section

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set production environment variables:
   - Update `NEXT_PUBLIC_SERVER_URL` to your production URL
   - Ensure `DATABASE_URI` points to your production database
   - Set a strong `PAYLOAD_SECRET`

3. Start the production server:
   ```bash
   npm start
   ```

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check `DATABASE_URI` format: `postgresql://user:password@host:port/database`
- Ensure database exists

### Admin Dashboard Not Loading
- Check that `PAYLOAD_SECRET` is set
- Verify API routes are accessible at `/api/payload/*`
- Check browser console for errors

### Images Not Displaying
- Verify `NEXT_PUBLIC_SERVER_URL` is set correctly
- Check that media files are being uploaded to the correct directory
- Ensure image URLs are accessible

