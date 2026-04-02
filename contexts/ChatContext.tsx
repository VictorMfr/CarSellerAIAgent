import { Content } from "@google/genai";
import React, { createContext, Dispatch, SetStateAction, useContext, useState } from "react";

// 1. Definimos la estructura de la acción de PayPal
export interface PayPalAction {
    carId: string;
    model: string;
    price: number;
}

// 2. Extendemos la interfaz Content original para incluir 'action'
export interface ExtendedContent extends Content {
    action?: PayPalAction;
}

interface IChatContext {
    chatStart: boolean,
    setChatStart: Dispatch<SetStateAction<boolean>>,
    userInput: string,
    setUserInput: Dispatch<SetStateAction<string>>,
    // 3. Usamos la interfaz extendida aquí
    history: ExtendedContent[],
    setHistory: Dispatch<SetStateAction<ExtendedContent[]>>,
    busy: boolean,
    setBusy: Dispatch<SetStateAction<boolean>>
}

const chatContext = createContext<IChatContext | undefined>(undefined);

export const useChatContext = () => {
    const ctx = useContext(chatContext);
    if (!ctx) throw new Error('Debe encerrarse en su Provider antes de usar el useChatContext')
    return ctx;
}

export default function ChatContextProvider({ children }: { children: React.ReactNode }) {
    const [chatStart, setChatStart] = useState<boolean>(false);
    const [userInput, setUserInput] = useState<string>('');
    // 4. Inicializamos el estado con el tipo extendido
    const [history, setHistory] = useState<ExtendedContent[]>([]);
    const [busy, setBusy] = useState<boolean>(false);

    const data: IChatContext = {
        chatStart,
        setChatStart,
        userInput,
        setUserInput,
        history,
        setHistory,
        busy,
        setBusy
    }

    return (
        <chatContext.Provider value={data}>
            {children}
        </chatContext.Provider>
    )
}