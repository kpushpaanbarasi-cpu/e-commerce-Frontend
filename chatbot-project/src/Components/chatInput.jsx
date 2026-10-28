 import { useState } from 'react'
 import {Chatbot} from 'supersimpledev';
 import dayjs from 'dayjs';
 import './ChatInput.css';
 export function ChatInput({chatMessages,setChatMessages}){
                 const [currInput,setcurrInput]=useState('');
              function saveInput(event){
            setcurrInput(event.target.value);
      }
      function handleKey(event){
        if(event.key==='Enter'){
          sendMessage()
        }
        else if(event.key==='Escape'){
          setcurrInput('');
        }
      }
      async function sendMessage(){
           setcurrInput('');
        const newMessages=[
                      ...chatMessages,
                      {
                        message:currInput,
                        sender:'user',
                        id:crypto.randomUUID(),
                        time:dayjs().valueOf()
                      },
                      {
                        message:'Loading...',
                        sender:'robot',
                        id:crypto.randomUUID()
                      }
                    ];
             setChatMessages(newMessages);
             const response=await Chatbot.getResponseAsync(currInput);
             setChatMessages([
                // This makes a copy of newChatMessages, but without the
            // last message in the array.
               ...newMessages.slice(0,newMessages.length-1),
               {
                 message:response,
                 sender:'robot',
                 id:crypto.randomUUID(),
                time:dayjs().valueOf()
                }
              ]);
      }
      function clear(){
            setChatMessages([]);
      }
           return (
            <div className="text-portion">
            <input className="input"
            onChange={saveInput}
            value={currInput}
            placeholder="Send a message to me"
             size="30"
             onKeyDown={handleKey}
             />
             <button className="send"onClick={sendMessage}>Send</button>
             <button className="clear"onClick={clear}>Clear</button>
       
        </div>);
        }