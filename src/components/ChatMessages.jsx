 import { useEffect,useRef } from 'react'
 import {ChatMessage} from './ChatMessage'
import './ChatMessages.css'

 function ChatMessages({chatMessages}){
        const ChatMessagesRef=useRef(null)
        useEffect(()=>{
          const containerElem=ChatMessagesRef.current
          if(containerElem){
            containerElem.scrollTop=containerElem.scrollHeight
          }//scrollTop tells how much to scroll from top

        },[chatMessages])
        return(
          <div className="chat-messages-container" ref={ChatMessagesRef}>
            {chatMessages.map((chatMessage)=>{
                  return(
                    <ChatMessage message={chatMessage.message}
                      sender={chatMessage.sender}
                      key={chatMessage.id}
                    />
                  );
                })
            }
          </div>
        );
    }

    export default ChatMessages;//useful to export one thing