import { useState,useEffect } from 'react'
import { ChatInput } from './chatInput';
import{Chatbot} from 'supersimpledev'
import Chat from './Chat';
import './App.css'            
function App(){
                   const [chatMessages,setChatMessages]=useState(()=>{
                    const savedMessages=localStorage.getItem('chatMessages');
                    return savedMessages?JSON.parse(savedMessages):[];
                   });//the useState is imported so..no need to React.useState()
                //const [chatMessages,next]=array;
                //  const chatMessages=array[0];
                // const next=array[1];
                 useEffect(() => {
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!❤️',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    });

  // [] tells useEffect to only run once. We only want to run
  // this setup code once because we only want to add these
  // extra responses once.
  }, []);
  useEffect(()=>{
        localStorage.setItem('chatMessages',JSON.stringify(chatMessages));
  },[chatMessages])
                  return( <div className="app-component">
                    {chatMessages.length===0&&(<p className="title"> Welcome to the chatbot project! Send a message using the textbox below.</p>)}
                     <Chat
                      chatMessages={chatMessages}/>
                          <ChatInput 
                    chatMessages={chatMessages}
                    setChatMessages={setChatMessages}/>
                </div>
              );
                };

export default App
