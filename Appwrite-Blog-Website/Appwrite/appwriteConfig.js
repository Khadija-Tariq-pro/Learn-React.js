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
    async getPost( slug){
        try {
            return await this.databases.getDocument(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                slug
            )
        } catch (error) {
            throw error;
        }
    }
    async getPosts(queries = [Query.equal("status", true)]){
        try {
            return await this.databases.listDocuments(
                config.appwritDatabaseid,
                config.appwriteCollectionid,
                queries,
            )
        } catch (error) {
            console.log("Appwrite serive :: getPosts :: error", error);
            return false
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
    getFilePreview(fileId){
        return this.storage.getFilePreview(
            config.appwriteBucketid,
            fileId
        )
    }

}

const service = new Service;
export default service;