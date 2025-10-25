import React from 'react';

export default function NotFound404() {

    return (
        <main className='empty-state'>
            <div className="empty-state-emoji">⛓️‍💥</div>
            <h2>404 Error</h2>
            <p className='empty-state-message'>
                Oops! The page you’re looking for doesn’t exist.
            </p>
            <a href='/'>
            <button className="btn btn-primary">
            Back to Home
                </button></a>
        </main>
    );
}
