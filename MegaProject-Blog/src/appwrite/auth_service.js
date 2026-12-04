import { Client, Account, ID } from "appwrite";
import config from "../config/config";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId)

        this.account = new Account(this.client)
    }
    // sign up

    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name
            })

            if (userAccount) {
                // get the user logged in 
                return this.login({email, password})
            } else {
                return userAccount;
            }
        }
        catch (error) {
            throw error;
        }
    }

    //login
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({
                email,
                password
            })
        } catch (error) {
            throw error;
        }
    }
    // get current user

    async getCurrentUser(){
        try {
            return await this.account.get()
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error", error)
        }

        // if nothing returns then return null;
        return null
    }
    
    // logout
    async logout(){
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error)
        }
    }
    // password recovery
    // token expiratin prevention

}

const authService = new AuthService()

export default authService;