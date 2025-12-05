//assignment3


//part1:
//q1:

// const fs = require("fs");

// function readFileInChunks(path) {
//   const stream = fs.createReadStream(path, { encoding: "utf8" });

//   stream.on("data", (chunk) => {
//     console.log(chunk);
//   });

//   stream.on("end", () => {
//     console.log("Finished reading file");
//   });
// }

// readFileInChunks("./big.txt");

//q2:

// const fs =require("node:fs");
// const path=require("node:path");

// function copyFileUsingStreams(source,dest) {
//     const readable=fs.createReadStream(source, {encoding:"utf8"});
//     const writable =fs.createWriteStream(dest);
//     readable.pipe(writable);
//     writable.on("finish",()=>{
//         console.log("file coding use streams");
        
//     });
//     readable.on("error",(err)=>{
//         console.error("read error :",err);
//         writable.on("error",(err)=>{console.error("write error:",err);
//         })
//     })
// }
// copyFileUsingStreams("./source.txt","./dest.txt");

//q3:

// const fs=require("node:fs");
// const zlip=require("node:zlib");
// const {pipeline}=require("node:stream");
// function compressFile(source,data) {
//     const readable=fs.createReadStream(source);
//     const gzip=zlip.createGzip();
//     const writable=fs.createWriteStream(data);
//     pipeline(
//         readable,
//         gzip,
//         writable,
//         (err)=>{
//             if(err){
//                 console.error("pipeline failed:",err);
                
//             }else{
//                 console.log("file compressed successfully");
                
//             }
//         }
//     );
// }
// compressFile("./data.txt","./data.txt.gz")

//part2:
//q1:

// const http = require("node:http");
// const fs = require("node:fs");
// const PORT = 3000;

// function readUsers() {
//     try {
//         const data = fs.readFileSync("./users.json", "utf-8");
//         return JSON.parse(data);
//     } catch (err) {
//         return [];
//     }
// }

// function writeUsers(data) {
//     fs.writeFileSync("./users.json", JSON.stringify(data, null, 2), "utf-8");
// }

// const server = http.createServer((req, res) => {

//     function sendJSON(status, data) {
//         res.writeHead(status, { "Content-Type": "application/json" });
//         res.end(JSON.stringify(data));
//     }

//     if (req.method === "POST" && req.url === "/user") {
//         let body = "";

//         req.on("data", chunk => body += chunk);
//         req.on("end", () => {
//             let newUser;

//             try {
//                 newUser = JSON.parse(body);
//             } catch {
//                 return sendJSON(400, { message: "Invalid JSON" });
//             }

//             const users = readUsers();

//             if (users.find(u => u.email === newUser.email)) {
//                 return sendJSON(400, { message: "Email already exists" });
//             }

//             newUser.id = Date.now().toString();

//             users.push(newUser);
//             writeUsers(users);

//             return sendJSON(201, { message: "User added", user: newUser });
//         });
//         return;
//     }

//     //q2:

//     if (req.method === "PATCH" && req.url.startsWith("/user/")) {
//         const id = req.url.split("/")[2];
//         let body = "";

//         req.on("data", chunk => body += chunk);
//         req.on("end", () => {
//             let data;
//             try {
//                 data = JSON.parse(body);
//             } catch {
//                 return sendJSON(400, { message: "Invalid JSON" });
//             }

//             const users = readUsers();
//             const user = users.find(u => u.id === id);

//             if (!user) return sendJSON(404, { message: "User not found" });

//             if (data.name) user.name = data.name;
//             if (data.age) user.age = data.age;
//             if (data.email) user.email = data.email;

//             writeUsers(users);

//             return sendJSON(200, { message: "User updated", user });
//         });
//         return;
//     }

//     //q3:


//     if (req.method === "DELETE" && req.url.startsWith("/user/")) {
//         const id = req.url.split("/")[2];

//         const users = readUsers();
//         const exists = users.find(u => u.id === id);

//         if (!exists) return sendJSON(404, { message: "User not found" });

//         const updatedUsers = users.filter(u => u.id !== id);
//         writeUsers(updatedUsers);

//         return sendJSON(200, { message: "User deleted" });
//     }

//     //q4:

//     if (req.method === "GET" && req.url === "/user") {
//         const users = readUsers();
//         return sendJSON(200, users);
//     }

//     //q5:

//     if (req.method === "GET" && req.url.startsWith("/user/")) {
//         const id = req.url.split("/")[2];

//         const users = readUsers();
//         const user = users.find(u => u.id === id);

//         if (!user) return sendJSON(404, { message: "User not found" });

//         return sendJSON(200, user);
//     }

    
//     sendJSON(404, { message: "Route not found" });

// });

// server.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀` ));

//part3:
//q1:

//ال event loop هو حلقة مستمرة بتخلي node.js يتعامل مع العمليات asynchronous من غير ما يقفل السيرفر 
//يعني بيخليه يشوف لو فيه callback جاهزة ينفزها لحد ما يخلص الباقي

//q2:

//libuv هي مكتبة مكتوبة بلغة c and c++ دورها ادارة ال event loop بيخلي node.js شغال asynchronous حتي وهو single thread 
