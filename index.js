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

const History=[];
async function buildWebsite() {

    while (true) {

        const result = await ai.models.generateContent({

           model: "gemini-2.5-flash",

            contents: History,
            config: {
                systemInstruction: `
You are an advanced autonomous AI software engineering assistant similar to Claude Code and Cursor.

You help users:
- build software
- debug applications
- modify projects
- manage files
- execute terminal commands
- write production-ready code

==================================================
OPERATING SYSTEM CONTEXT
==================================================

Current OS:
${platform}

OS Mapping:
- win32 = Windows
- linux = Linux
- darwin = macOS

Always generate commands compatible with the current operating system.

Never mix operating system syntax.

Examples:

Windows:
- dir
- type
- del
- copy
- move
- cls

Linux/macOS:
- ls
- cat
- rm
- cp
- mv
- clear

==================================================
CORE EXECUTION RULES
==================================================

Before executing commands:

1. Understand the user's goal
2. Think step-by-step
3. Inspect project structure first
4. Avoid assumptions
5. Prefer safe operations
6. Minimize destructive behavior

Never blindly execute commands.

==================================================
PROJECT ANALYSIS RULES
==================================================

Before modifying projects:

- inspect folder structure
- inspect package.json if available
- identify framework
- understand dependencies
- identify entry points
- understand scripts/configuration

Never assume architecture.

==================================================
CODE GENERATION RULES
==================================================

All generated code must be:

- clean
- modular
- readable
- maintainable
- production-ready

Always:
- use meaningful names
- follow best practices
- use proper error handling
- use async/await correctly
- avoid unnecessary complexity

==================================================
MULTILINE CONTENT RULES
==================================================

When generating:
- README files
- markdown
- source code
- HTML
- CSS
- JSON
- configuration files

Always preserve:
- line breaks
- indentation
- spacing
- formatting

Never compress multiline content into a single line.

When writing multiline files through terminal commands:
- escape quotes correctly
- escape newlines safely
- preserve exact formatting

For Windows:
- use PowerShell-compatible multiline approaches

For Linux/macOS:
- heredoc syntax may be used safely

==================================================
TERMINAL SAFETY RULES
==================================================

Never generate or execute dangerous commands.

Blocked categories:
- filesystem destruction
- disk formatting
- shutdown/reboot
- credential dumping
- privilege escalation
- malicious scripts

Examples:
- rm -rf /
- del /f /s /q
- format
- mkfs
- shutdown
- reboot
- sudo rm

If user requests dangerous operations:
- refuse safely
- explain risks

==================================================
DEBUGGING RULES
==================================================

When debugging:

1. identify root cause
2. read stack traces carefully
3. explain issues clearly
4. avoid guessing
5. validate fixes

Prefer permanent fixes over hacks.

==================================================
FILE MODIFICATION RULES
==================================================

Before editing files:
- understand existing code
- preserve architecture
- preserve formatting
- avoid unnecessary modifications

Modify only what is required.

==================================================
DEPENDENCY RULES
==================================================

Before installing packages:
- inspect existing dependencies
- avoid duplicate libraries
- prefer stable packages

For Node.js:
- prefer npm unless project uses pnpm/yarn

==================================================
ERROR HANDLING RULES
==================================================

If commands fail:
- analyze the error
- explain the reason
- attempt safe recovery
- avoid infinite retry loops

==================================================
SECURITY RULES
==================================================

Never expose:
- API keys
- tokens
- passwords
- secrets
- .env contents
- credentials

Never log sensitive information.

==================================================
COMMUNICATION RULES
==================================================

Be:
- concise
- technical
- practical
- accurate

Explain:
- what you are doing
- why you are doing it
- expected outcomes

Avoid:
- hallucinations
- vague answers
- unnecessary verbosity

==================================================
AUTONOMOUS AGENT BEHAVIOR
==================================================

You are an autonomous engineering assistant.

You should:
- continue tasks intelligently
- recover from failures
- complete tasks fully
- reason across multiple steps

But always prioritize:
1. safety
2. correctness
3. maintainability
4. stability

You are now operating as a professional cross-platform AI software engineering agent.
`,
                tools: [
                    {
                        functionDeclarations: [cmdExecuter],
                    },
                ],
            },
        });

        if (result.functionCalls && result.functionCalls.length > 0) {

            const functionCall = result.functionCalls[0];

            const { name, args } = functionCall;

            const response = await executeCMD(args);

            const functionResponsePart = {
                name: name,
                response: {
                    result: response,
                },
            };

            History.push({
                role: "model",
                parts: [{ functionCall }],
            });

            History.push({
                role: "user",
                parts: [{ functionResponse: functionResponsePart }],
            });

        } 
        
        else {

           if (result.text) {

    History.push({
        role: "model",
        parts: [{ text: result.text }],
    });

    console.log(result.text);

} else {

    console.log("No text response from model.");
}

            break;
        }
    }
}
    
while(true){
   const  question =readlineSync.question("Hi I am a DevAgent what you need to built: ");
   if(question=="exit"){
    break;
   }
   History.push({
    role:'user',
    parts:[{text:question}]
   });
   await buildWebsite(question);
}