

import { useState } from 'react'
import './App.css'
import Playground from './Playground.jsx'

function App() {
    const [activePage, setActivePage] = useState('dashboard')

    return (
        <div className="app">
            <aside className="sidebar">
                <h2>AINexus</h2>
                <p className="subtitle">AI API Management</p>

                <nav>
                    <a
                        href="#dashboard"
                        className={activePage === 'dashboard' ? 'active' : ''}
                        onClick={(e) => {
                            e.preventDefault()
                            setActivePage('dashboard')
                        }}
                    >
                        Dashboard
                    </a>

                    <a
                        href="#playground"
                        className={activePage === 'playground' ? 'active' : ''}
                        onClick={(e) => {
                            e.preventDefault()
                            setActivePage('playground')
                        }}
                    >
                        AI Playground
                    </a>
                </nav>
            </aside>

            <main className="main-content">
                {activePage === 'dashboard' ? (
                    <>
                        <header>
                            <div>
                                <h1>Dashboard</h1>
                                <p>Welcome to your AI API management platform.</p>
                            </div>
                            <span className="status">● System Online</span>
                        </header>

                        <section className="cards">
                            <div className="card">
                                <p>Total API Requests</p>
                                <h2>0</h2>
                                <span>All requests</span>
                            </div>

                            <div className="card">
                                <p>Tokens Used</p>
                                <h2>0</h2>
                                <span>Input + output tokens</span>
                            </div>

                            <div className="card">
                                <p>Estimated Cost</p>
                                <h2>$0.00</h2>
                                <span>API consumption</span>
                            </div>

                            <div className="card">
                                <p>Success Rate</p>
                                <h2>100%</h2>
                                <span>Request status</span>
                            </div>
                        </section>

                        <section className="welcome-panel">
                            <h2>Welcome to AINexus</h2>
                            <p>
                                Manage AI API integrations, monitor token consumption,
                                track costs and explore generative AI models from one platform.
                            </p>
                            <button onClick={() => setActivePage('playground')}>
                                Open AI Playground
                            </button>
                        </section>
                    </>
                ) : (
                    <Playground />
                )}
            </main>
        </div>
    )
}

export default App
