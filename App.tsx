import React from 'react';
import { Deck } from './components/Deck';

const App: React.FC = () => {
  return (
    <div className="antialiased text-gray-900 bg-[#F9FAFB]">
      <Deck />
    </div>
  );
};

export default App;