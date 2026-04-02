import { useChatContext } from "@/contexts/ChatContext";
import { Content } from "@google/genai";
import { SubmitEventHandler } from "react";

export default function useUserInputController() {
    const { userInput, setUserInput, busy, history, setHistory, setBusy, chatStart, setChatStart } = useChatContext();

    const submitMessage: SubmitEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault();

        const message = userInput;
        setUserInput("");

        if (!message || busy) return;

        setBusy(true);

        if (!chatStart) setChatStart(true);

        // 1. Creamos la constante con el mensaje NUEVO incluido
        const newContent: Content = {
            role: 'user',
            parts: [{ text: message }]
        };

        const newHistory: Content[] = [...history, newContent];

        // Actualizamos el estado para la UI
        setHistory(newHistory);

        try {
            const response = await fetch('/api/mcp', {
                method: 'POST',
                body: JSON.stringify({
                    message,
                    history
                }),
                headers: { 'Content-Type': 'application/json' }
            });

            if (!response.ok) {
                throw new Error('Ha ocurrido un error con la solicitud');
            }

            const data = await response.json();

            if (data.type === "ACTION_PAYPAL") {
                setHistory(prev => [...prev, { 
                    role: 'model', 
                    parts: [{ text: data.message }],
                    action: data.data 
                }]);
            } else {
                setHistory(prev => [...prev, { 
                    role: 'model', 
                    parts: [{ text: data.message || data }] 
                }]);
            }
        } catch (error) {
            console.error(error);
            setHistory(prev => [...prev, { 
                role: 'model', 
                parts: [{ text: 'Hubo un error al procesar la solicitud' }] 
            }]);
        } finally {
            setBusy(false);
        }
    }

    return {
        userInput,
        setUserInput,
        submitMessage
    }
}