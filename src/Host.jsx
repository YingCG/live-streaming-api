import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import React, { useEffect, useState } from 'react'

export default function Host() {

    const containterRef = React.useRef(null)
    const [roomId] = useState("room-" + Date.now())

    useEffect(() => {
        const appId =" app id here";
        const appSign = "app sign";
        const userID = String(Math.floor(Math.random()*100000));
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appId, appSign, roomId, userID, "Host");
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container: containterRef.current, 
            sharedLinks:[{name: "Join as Audience", url: window.location.origin + "?roomId=" + roomId}],
           	turnOnCameraWhenJoining: true,
           	showMyCameraToggleButton: true,
           	showAudioVideoSettingsButton: true,
           	showScreenSharingButton: true,
           	showTextChat: true,
           	showUserList: true,
           	scenario: {
           		mode: "LiveStreaming",
           		config: {
           			role: "Host",
         		},
         	},
         
        }),[roomId]
    })
  return (
    <div>
      Host
    </div>
  )
}
