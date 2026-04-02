import { NextResponse } from "next/server";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { Content, GoogleGenAI, Type } from "@google/genai";

interface ClientRequest {
    message: string;
    history: Content[];
}

export async function POST(request: Request) {
    if (!process.env.GOOGLE_API_KEY) {
        return NextResponse.json({ success: false, error: 'Google API key no configurada' }, { status: 500 });
    }

    if (!process.env.MCP_SERVER_URL) {
        return NextResponse.json({ success: false, error: 'No se ha configurado una URL del MCP Server' }, { status: 500 });
    }

    const { message, history }: ClientRequest = await request.json();

    if (!message) {
        return NextResponse.json({ success: false, error: 'Mensaje no proporcionado' }, { status: 400 });
    }

    try {
        const client = new Client({
            name: 'Agente de ventas',
            version: '1.0.0'
        });

        const transport = new StreamableHTTPClientTransport(new URL(process.env.MCP_SERVER_URL));
        await client.connect(transport);

        const mcpTools = await client.listTools();

        const ai = new GoogleGenAI({
            apiKey: process.env.GOOGLE_API_KEY,
        });

        const mappedMcpTools = mcpTools.tools.map(tool => ({
            name: tool.name,
            description: tool.description,
            parameters: {
                type: Type.OBJECT,
                properties: tool.inputSchema.properties,
                required: tool.inputSchema.required
            }
        }));

        const paypalTool = {
            name: "iniciar_proceso_pago_paypal",
            description: "Ejecutar cuando el usuario confirma definitivamente que quiere comprar un auto específico.",
            parameters: {
                type: Type.OBJECT,
                properties: {
                    carId: { type: Type.STRING, description: "ID del auto" },
                    model: { type: Type.STRING, description: "Nombre/Modelo del auto" },
                    price: { type: Type.NUMBER, description: "Precio total" }
                },
                required: ["carId", "model", "price"]
            }
        };

        const chat = ai.chats.create({
            model: "models/gemini-2.5-flash",
            history,
            config: {
                systemInstruction: 'Eres un vendedor de autos. Usa las herramientas MCP para consultar inventario. Si el usuario decide comprar, usa la herramienta "iniciar_proceso_pago_paypal".',
                tools: [{
                    functionDeclarations: [...mappedMcpTools, paypalTool]
                }]
            }
        });

        const response = await chat.sendMessage({ message });
        const call = response.candidates?.[0].content?.parts?.find(p => p.functionCall);

        if (call && call.functionCall && call.functionCall.name) {
            const toolName = call.functionCall.name;

            if (toolName === "iniciar_proceso_pago_paypal") {
                return NextResponse.json({
                    type: "ACTION_PAYPAL",
                    data: call.functionCall.args,
                    message: "Generando orden de pago..."
                });
            }

            const toolresult = await client.callTool({
                name: toolName,
                arguments: call.functionCall.args
            });

            const finalResult = await chat.sendMessage({
                message: [{
                    functionResponse: { name: toolName, response: toolresult }
                }]
            });

            return NextResponse.json({ type: "TEXT", message: finalResult.text });
        }

        return NextResponse.json({ type: "TEXT", message: response.text });

    } catch (error) {
        console.error('Error en el agente: ', error);
        return NextResponse.json({ success: false, error: 'Ha ocurrido un error' }, { status: 500 });
    }
}