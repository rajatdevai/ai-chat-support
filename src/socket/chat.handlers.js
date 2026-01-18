import Message from "../models/Message.js";
import {aiQueue} from "../queues/ai.queue.js";

export default function chatHandlers(io, socket){
    socket.on("join_room",(roomId)=>{
        socket.join(roomId);
    })
   socket.on("send_message",async(data)=>{
    const message = new Message({
        roomId:data.roomId,
        senderId:data.senderId,
        text:data.text,
        
    })
    io.on(data.roomId,()=>{
        socket.emit("receive_message",message)
    })

    aiQueue.add("process_message",{
        roomId:data.roomId,
        senderId:data.senderId,
        text:data.text,
    })
    
   })

}