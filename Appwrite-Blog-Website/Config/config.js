// Environment varibles are stored in .env file and imported here to be used in the application for best practices. This is a production grade approach.

const config = {
    appwriteurl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectid: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwritDatabaseid: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollectionid: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucketid: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}

export default config;