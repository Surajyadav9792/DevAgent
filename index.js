import { GoogleGenAI,Type } from "@google/genai";
import { exec } from "child_process";
import readlineSync from "readline-sync";
import util from "util"
import os from "os" //by this we can know which platform we are using as like window mac etc
const platform =os.platform();
import "dotenv/config";


const execute = util.promisify(exec);

const ai = new GoogleGenAI({
  apiKey: process.env.apiKey
});

//tool which excute the cmd
async function executeCMD({command}){
    try{
        //here in the stdout we store the cmd feedback when the cmd is successfully excuted
        //and in stderr we store the error if any reason our cmd id not run successfully or give error 
       const {stdout,stderr}=await execute(command);
       if(stderr){
        return `Error: ${stderr}`
       }
       return `Success: ${stdout}`
    }
    catch(err){
        return `Error: ${err}`
    }
}

//making schema for this tool which is give to the our LLM 
const cmdExecuter = {
  name: "executeCMD",
  description:
    "Execute shell or terminal commands on the user's machine. Useful for creating, reading, updating, deleting files/folders, running servers, installing packages, and other system operations.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      command: {
        type: Type.STRING,
        description:
          "The shell or terminal command to execute. Example: 'ls', 'mkdir test', 'npm install express', 'node index.js'",
      },
    },
    required: ["command"],
  },
};