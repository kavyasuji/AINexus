/*

import { useState } from 'react'

function Playground() {
    const [model, setModel] = useState('gpt-4.1-mini')
    const [prompt, setPrompt] = useState('')
    const [response, setResponse] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!prompt.trim()) {
            alert('Please enter a prompt')
            return
        }

        setLoading(true)
        setResponse('')

        try {
            const result = await fetch(
                'http://localhost:5200/api/ai/status'
            )

            if (!result.ok) {
                throw new Error('Backend request failed')
            }

            const data = await result.json()

            setResponse(data.message)
        } catch (error) {
            setResponse('Unable to connect to the backend. Please try again.')
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="playground">
            <h1>AI Playground</h1>
            <p>Test generative AI models and explore API responses.</p>

            <div className="playground-panel">
                <label>Select AI Model</label>

                <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                >
                    <option value="gpt-4.1-mini">GPT-4.1 Mini</option>
                    <option value="gpt-4.1">GPT-4.1</option>
                </select>

                <label>Enter your prompt</label>

                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask something to the AI model..."
                    rows="6"
                />

                <button onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Connecting...' : 'Send Prompt'}
                </button>

                {response && (
                    <div className="response">
                        <h3>Backend Response</h3>
                        <p>{response}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Playground
*/

import { useState } from 'react'

function Playground() {
    const [model, setModel] = useState('gpt-4.1-mini')
    const [prompt, setPrompt] = useState('')
    const [response, setResponse] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!prompt.trim()) {
            alert('Please enter a prompt')
            return
        }

        setLoading(true)
        setResponse('')

        try {
            const result = await fetch(
                'http://localhost:5200/api/ai/chat',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        model: model,
                        prompt: prompt
                    })
                }
            )

            const data = await result.json()

            if (!result.ok) {
                throw new Error(data.message || 'Request failed')
            }

            setResponse(data.message)
        } catch (error) {
            setResponse(
                'Unable to process your request. Please try again.'
            )
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="playground">
            <h1>AI Playground</h1>
            <p>Test generative AI models and explore API responses.</p>

            <div className="playground-panel">
                <label>Select AI Model</label>

                <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                >
                    <option value="gpt-4.1-mini">GPT-4.1 Mini</option>
                    <option value="gpt-4.1">GPT-4.1</option>
                </select>

                <label>Enter your prompt</label>

                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask something to the AI model..."
                    rows="6"
                />

                <button onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Sending...' : 'Send Prompt'}
                </button>

                {response && (
                    <div className="response">
                        <h3>Backend Response</h3>
                        <p>{response}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Playground
