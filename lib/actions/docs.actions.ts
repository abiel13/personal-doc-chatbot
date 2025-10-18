"use server";
import axios from "axios";

const baseurl = process.env.NEXT_BASE_URL;

export async function createUserDocument(file: File) {
  try {
    const resposne = axios.post(`${baseurl}/upload-documents`);
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export async function getUserDocuments(userId: string) {
  try {
    const userdocs = axios.get(`${baseurl}/documents'`);
    return userdocs;
  } catch (error: any) {
    throw new Error(error.message);
  }
}


export async function getDocument (userId:string,docuemntId:string){
    try {
        const userdoc = axios.get(`${baseurl}/documents/:id`)
    } catch (error:any) {
        throw new Error(error.message)
    }
}