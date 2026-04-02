import { useChatContext } from "@/contexts/ChatContext";
import Markdown from "react-markdown";
import BuyBubble from "./BuyBubble/BuyBubble";

export default function ChatStarted() {
    const { history, busy } = useChatContext();

    return (
        <div className="w-full max-w-3xl h-[600px] mx-auto p-6 overflow-y-auto flex flex-col gap-8 bg-white selection:bg-blue-100">
            {history.map((msg, index) => {
                const isUser = msg.role === "user";
                const message = msg.parts?.[0].text || 'El modelo no ha enviado ninguna respuesta';

                return (
                    <div key={index} className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
                        <div className={`flex gap-4 max-w-[85%] ${isUser ? "flex-row-reverse" : "flex-row"}`}>
                            
                            {!isUser && (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-purple-400 flex-shrink-0 flex items-center justify-center">
                                    <span className="text-white text-[10px] font-bold">AI</span>
                                </div>
                            )}

                            <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
                                <div className={`px-4 py-2 rounded-2xl ${
                                    isUser 
                                    ? "bg-gray-100 text-gray-800 rounded-tr-none" 
                                    : "bg-transparent text-gray-800 leading-relaxed"
                                }`}>
                                    <div className={`prose prose-slate max-w-none ${!isUser ? "prose-p:leading-7" : ""}`}>
                                        <Markdown>{message}</Markdown>
                                    </div>
                                </div>

                                {/* El botón de compra aparece debajo del texto del modelo */}
                                {!isUser && msg.action && (
                                    <div className="w-full mt-4 max-w-sm">
                                        <BuyBubble action={msg.action}/>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}

            {busy && (
                <div className="flex gap-4 animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                    </div>
                </div>
            )}
        </div>
    );
}