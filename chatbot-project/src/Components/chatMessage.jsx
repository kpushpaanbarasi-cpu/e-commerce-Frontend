import Robotprofile from '../assets/robot.png';
import Userprofile from '../assets/puppy.jpg';
import dayjs from 'dayjs';
import './chatMessage.css'
export function ChatMessage( {message,sender,time}){
            //const {message,sender}=props;
            /*
                if(sender==='robot'){
                    return(
                <div>
                    <img src="robot.png" width="60"/>
                {message}
                </div>
             );
                };
                {
                */
               return(
                 <div className={sender==='user'?'chat-user':'chat-robot'}>
                  {sender==='robot' &&  
                  (<img src={Robotprofile} className="robot-img"/>)}
                  <div className="message">
                {message}
     {time && (
          <div className='chat-message-time'>
            {dayjs(time).format('h:mma')}
          </div>
        )}
                </div>
               {sender==='user'&& <img src={Userprofile} className="user-img"/>}
                </div>
             );
                };