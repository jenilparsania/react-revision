import { useState } from "react";

function UseStateComp(){
    const ToggleMessage = () => {
        let [notification,setNotifications] = useState(0);
        function increment() {
            setNotifications(notification + 1);
        }

        return (
            <div>
                <button onClick={increment}>
                    Increase Count
                </button>
                {notification}
            </div>
        )
    }

    return(
            <div>
                <ToggleMessage/>
                <ToggleMessage/>
                <ToggleMessage/>
            </div>
        )

}

export default UseStateComp;