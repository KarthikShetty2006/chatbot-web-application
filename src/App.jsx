import { useState} from 'react'
import './App.css'
import {ChatInput} from './components/ChatInput.jsx'
import ChatMessages from './components/ChatMessages.jsx'
      

function App(){//container

        const [chatMessages,setChatMessages]=useState([{
          message:"hello", sender:"user",id:"id1"
        },{
          message:"how can i help you", sender:"robot",id:"id2"
        },{
          message:"what is the date", sender:"user",id:"id3"
        },{
          message:"today is 30-05-20225", sender:"robot",id:"id4"
        }
        ])
      //const [Chatmessages,setChatmessages]= array gives the data in useState
        return(
          <div className="app-container">
            <ChatMessages chatMessages={chatMessages}/>
            <ChatInput 
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
            /> 
          </div>
        );
      }

export default App
