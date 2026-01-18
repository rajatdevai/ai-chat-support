import chatHandlers from "./chat.handlers";
export const setUpHandler= io=>{
    io.on("connection",socket=>{
        console.log("Client connected",socket.id)
        socket.on("disconnect",()=>{
            console.log("Client disconnected",socket.id)
        })
        socket.on("chat",data=>{
            chatHandlers.handleChat(socket,data)
        })
    })
}