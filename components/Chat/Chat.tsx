import { useChatContext } from "@/contexts/ChatContext";
import ChatStarted from "./ChatStarted/ChatStarted";
import WelcomeMessage from "./WelcomeMessage/WelcomeMessage";

export default function Chat() {

    const { chatStart } = useChatContext();

    if (chatStart) {
        return <ChatStarted/>
    }

    return (
        <WelcomeMessage/>
    )
}