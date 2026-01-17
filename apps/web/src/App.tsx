import React from 'react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Education Website Template
          </h1>
        </div>
      </header>
      <main>
        <div className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="education-card p-6">
              <h2 className="text-xl font-semibold text-gray-900">Welcome!</h2>
              <p className="mt-2 text-gray-600">
                This is a UI demonstration platform for a comprehensive education website.
                All data is fetched from static JSON files and persisted in localStorage.
              </p>
              <div className="mt-6">
                <button className="btn-primary">
                  Explore Courses
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
