import config from '../config/config'
import { Client, TablesDB, ID, Storage, Query } from 'appwrite'



export class AuthService {
    client = new Client()
    tablesDB
    bucket

    // initalizing appwrite client and tablesDB
    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)

        this.tablesDB = new TablesDB(this.client)
        this.bucket = new Storage(this.client)
    }

    // new post creation
    async createPost({ slug, title, content, featuredImage, status, userId }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCollectionId,
                rowId: ID.unique(),
                data: {
                    slug,
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            })
        } catch (error) {
            console.error("Appwrite config :: createPost :: error", error)
            throw error
        }
    }

    // update post
    async updatePost(rowId, { title, content, featuredImage, status }) {
        try {
            return await this.tablesDB.updateRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCollectionId,
                rowId,
                data: {
                    title,
                    content,
                    featuredImage,
                    status
                }
            })
        } catch (error) {
            console.error("Appwrite config :: updatePost :: error", error)
            return false
        }
    }

    // delete post
    async deletePost(rowId) {
        try {
            await this.tablesDB.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCollectionId,
                rowId
            })

            return true
        } catch (error) {
            console.error("Appwrite config :: deletePost :: error", error)
            throw error
        }
    }

    // get post
    async getPost(rowId) {
        try {
            return await this.tablesDB.getRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCollectionId,
                rowId
            })
        } catch (error) {
            console.error("Appwrite config :: getPost :: error", error)
            throw error
        }
    }

    // get all posts
    async getPosts(queries = [Query.equal('status', 'active')]) {
        try {
            return await this.tablesDB.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCollectionId,
                queries
            })
        } catch (error) {
            console.error("Appwrite config :: getPosts :: error", error)
            throw error
        }
    }

    // upload file to appwrite storage
    async uploadFile(file) {
        try {
            return await this.bucket.createFile({
                bucketId: config.appwriteBucketId,
                fileId: ID.unique(),
                file
            })
        } catch (error) {
            console.error("Appwrite config :: uploadFile :: error", error)
            throw error
        }
    }

    // delete file from appwrite storage
    async deleteFile(fileId) {
        try {
            return await this.bucket.deleteFile({
                bucketId: config.appwriteBucketId,
                fileId
            })
        } catch (error) {
            console.error("Appwrite config :: deleteFile :: error", error)
            throw error
        }
    }

    // download file from appwrite storage
    downloadFile(fileId) {
        try {
            return this.bucket.getFileDownload({
                bucketId: config.appwriteBucketId,
                fileId,
            });
        } catch (error) {
            console.error("Appwrite config :: downloadFile :: error", error);
            throw error;
        }
    }

    getFilePreview(fileId) {
        try {
            return this.bucket.getFilePreview({
                bucketId: config.appwriteBucketId,
                fileId
            })
        } catch (error) {
            console.error("Appwrite config :: getFilePreview :: error", error)
            throw error
        }
    }
}

const service = new AuthService()

export default service;
