import config from "../Config/config";
import {Client, Account, ID} from "appwrite";

export class AuthService{
    client = new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(config.appwriteurl)
        .setProject(config.appwriteProjectid);

        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}){
        try {
          const userAccount = await this.account.create(ID.unique(), email, password, name) ;
          if(userAccount){
            //Return and other method
            return this.login();
          }
          else{
            return userAccount;
          }
        } catch (error) {
           throw error;
        }
    }

    async login({email, password}){
        try {
        return await this.account.createEmailPasswordSession({email, password});
        } catch (error) {
            throw error;
        }
    }

    //Checking if user exists
    async getCurrentuser(){
        try {
        return await this.account.get();  
        }
        catch (error) {
            throw error;
        }

        return null;
    }

    async logout(){
        try {
           await this.account.deleteSessions(); 
        } catch (error) {
            console.log("appwrite session error", error);
        }
    }
}

const authservice = new AuthService();
export default authservice;