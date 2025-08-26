import { useState} from 'react'
import {Chatbot} from 'supersimpledev'
import './ChatInput.css'


export function ChatInput({chatMessages,setChatMessages}){
          const [inputText,setInputText]=useState('')//initially empty
          //inputText to initially store the content we typed
        function SaveInputText(event){
            setInputText(event.target.value)
        }

        function SendMessage(){

          const newChatMessage=[ //when chatMessages changes
            ...chatMessages,      //method ChatMessages is auto called
           {message:inputText,sender:"user",id:crypto.randomUUID()}
          ]
          setChatMessages(newChatMessage)

          const response=Chatbot.getResponse(inputText)
          setChatMessages([
            ...newChatMessage,
            {message:response,sender:"robot",id:crypto.randomUUID()}
          ])
          setInputText('')//after adding inputText,clear wats in inputText
          
        }
        return(
        <div className="chat-input-container">
          <input 
            placeholder="send a message to placeholder" 
            size="30"
            onChange={SaveInputText}
            value={inputText}//to clear the value in place holder,to keep them connected
            className="chat-input"
          />            
          <button 
           onClick={SendMessage} 
           className="send-button">Send</button>
        
        </div>
        );
      }

