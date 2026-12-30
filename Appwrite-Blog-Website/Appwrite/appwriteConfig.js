import config from "../Config/config";
import {Client, Databases,ID, Query, Storage} from "appwrite";

export class Service{
    client = new Client();
    databases;
    storage;

    constructor(){
        this.client
        .setEndpoint(config.appwriteurl)
        .setProject(config.appwriteProjectid);

        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    //post related services
    async createPost({ title, slug, content, featuredImage, userId, status }) {
    try {
        return await this.databases.createDocument(
            config.appwritDatabaseid,
            config.appwriteCollectionid,
            slug,
            {
                Title: title,
                Content: content,
                FeaturedImage: featuredImage,
                UserId: userId,
                Status: status
            }
        )
    } catch (error) {
        console.log("Create Post Error:", error)
        throw error
    }
}
    async updatePost(slug, { title, content, featuredImage, status }) {
    try {
        return await this.databases.updateDocument(
            config.appwritDatabaseid,
            config.appwriteCollectionid,
            slug,
            {
                Title: title,
                Content: content,
                FeaturedImage: featuredImage,
                Status: status
            }
        )
    } catch (error) {
        console.log("Update Post Error:", error)
        throw error
    }
}
    async deletePost( slug){
        try {
            await this.databases.deleteDocument(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                slug
            )
            return true;
        } catch (error) {
            throw error;
        }
    }
    
    // Converts Appwrite document attributes into camelCase
    // so they match the properties used in React components.
    normalizePost(post) {
    // Return null if no post is received.
    if (!post) return null;

        return {
        ...post,

        // Map Appwrite attributes to frontend properties.
        title: post.Title,
        content: post.Content,
        featuredImage: post.FeaturedImage,
        userId: post.UserId,
        status: post.Status,

        // Use 0 as the default view count if Views is not set.
        views: post.views ?? 0
    };
    }

    // Fetches a single post from Appwrite using its document ID.
    async getPost(slug) {
        try {
            const post = await this.databases.getDocument(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                slug
            );

            // Normalize the post before returning it to the frontend.
            return this.normalizePost(post);

        } catch (error) {
            // Log the error if the requested post cannot be retrieved.
            console.log("Get Post Error:", error);
            return null;
        }
    }

    // Fetches multiple posts from Appwrite.
    // By default, retrieves only published posts (Status = true).
    async getPosts(queries = [Query.equal("Status", true)]) {
        try {
            const response = await this.databases.listDocuments(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                queries
            );

            // Normalize every post so React components
            // can consistently access camelCase properties.
            return {
                ...response,
                documents: response.documents.map(
                    (post) => this.normalizePost(post)
                )
            };

        } catch (error) {
            // Log the error and return false if fetching fails.
            console.log("Get Posts Error:", error);
            return false;
        }
    }

    // Increment the view count of a post.
    async incrementPostViews(postId, currentViews = 0) {
        try {
            const updatedPost = await this.databases.updateDocument(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                postId,
                {
                    views: currentViews + 1
                }
            );

            return this.normalizePost(updatedPost);

        } catch (error) {
            console.error("Increment Post Views Error:", error);
            return null;
        }
    }

    // file upload service

    async uploadFile(file){
        try {
            return await this.storage.createFile(
                config.appwriteBucketid,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite serive :: uploadFile :: error", error);
            return false
        }
    }
    async deleteFile(fileId){
        try {
            await this.storage.deleteFile(
                config.appwriteBucketid,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false
        }
    }
    getFileView(fileId) {
    return this.storage.getFileView(
        config.appwriteBucketid,
        fileId
    );
}

}

const service = new Service;
export default service;