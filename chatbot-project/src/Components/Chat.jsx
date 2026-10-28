 import { useRef,useEffect } from 'react'
 import {ChatMessage} from './chatMessage'
 import './Chat.css';
 function Chat({chatMessages}){
                  const chatMessagesRef=useRef(null);
             useEffect(()=>{
              const containerElem=chatMessagesRef.current;
              if(containerElem){
                containerElem.scrollTop=containerElem.scrollHeight;
              }
                 
             },[chatMessages]);
                  return(
                    <div className="body-ele"ref={chatMessagesRef}>
                      
                   {chatMessages.map((chatMessage)=>{
                   return(
                    <ChatMessage
                           message={chatMessage.message}
                           sender={chatMessage.sender}
                           time={chatMessage.time}
                           key={chatMessage.id}
                           />
                       
                          );
                  })}

                  </div>
                )
            };
            export default Chat; 