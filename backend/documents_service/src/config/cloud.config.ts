import AWS, { S3 } from "aws-sdk";

export default class AwsSingleton{

    private static instance: AWS.S3;

    private constructor(){
        // private constructor to prevent instantiation
    }
    public static getInstance(): AwsSingleton {
        if(!AwsSingleton.instance){
            AwsSingleton.instance=new AWS.S3({ region: "us-east-1" });
        }
        return AwsSingleton.instance;
    }
}