import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import React, { useEffect, useRef, useState } from 'react'

function Join({onBack}) {
    const container= useRef(null);
    const [roomId, setRoomId] = useState(new URLSearchParams(window.location.search).get("roomId") || "")

    useEffect(()=>{
        if(!roomId) return;
        const appId = "You App ID";
        const appSign = "You App Sign";
        const userID = String(Math.floor(Math.random() * 100000));
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appId, appSign, roomId, userID, "Audience");
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container: container.current,
            scenario: {mode: ZegoUIKitPrebuilt.LiveStreaming, config: {role: "Audience"}},
            turnOnMicrophoneWhenJoining: false,
            showTextChat: true,
        })

    }, [roomId])
  return (
    <div>
      <button onClick={onBack}>Back</button>
      <h2>Join as Audience</h2>
      <input placeholder='Enter Room ID' value={roomId} onChange={e => setRoomId(e.target.value)}
      style={{padding: 8, fontSize: 16}}/>
      <button onClick={() => setRoomId(roomId)}>Join</button>
    </div>
  )
}

export default Join
