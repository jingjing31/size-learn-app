import React, { useState, useEffect } from 'react';
import { RefreshCw, Star } from 'lucide-react';

interface Item {
  name: string;
  emoji: string;
  size: number;
}

const items: Item[] = [
  { name: '🐘 大象', emoji: '🐘', size: 10 },
  { name: '🐭 老鼠', emoji: '🐭', size: 1 },
  { name: '🚗 汽车', emoji: '🚗', size: 8 },
  { name: '🚲 自行车', emoji: '🚲', size: 4 },
  { name: '🏀 篮球', emoji: '🏀', size: 3 },
  { name: '⚽ 足球', emoji: '⚽', size: 3 },
  { name: '🎾 网球', emoji: '🎾', size: 1 },
  { name: '🌳 大树', emoji: '🌳', size: 9 },
  { name: '🌱 小草', emoji: '🌱', size: 1 },
  { name: '🏠 房子', emoji: '🏠', size: 10 },
  { name: '⛺ 帐篷', emoji: '⛺', size: 5 },
  { name: '🍉 西瓜', emoji: '🍉', size: 6 },
  { name: '🍓 草莓', emoji: '🍓', size: 2 },
];

const App: React.FC = () => {
  const [pair, setPair] = useState<[Item, Item]>([items[0], items[1]]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const generateNewPair = () => {
    let item1: Item, item2: Item;
    do {
      item1 = items[Math.floor(Math.random() * items.length)];
      item2 = items[Math.floor(Math.random() * items.length)];
    } while (item1.size === item2.size || item1.name === item2.name);
    
    setPair([item1, item2]);
    setShowFeedback(false);
    setFeedback('');
  };

  useEffect(() => {
    generateNewPair();
  }, []);

  const handleChoice = (index: number) => {
    const chosen = pair[index];
    const other = pair[1 - index];
    
    if (chosen.size > other.size) {
      setFeedback('🎉 太棒了！答对了！');
      setScore(score + 1);
    } else {
      setFeedback('💡 再想想哦~ ' + pair[0].name + ' 和 ' + pair[1].name + ' 哪个更大呢？');
    }
    
    setShowFeedback(true);
    
    setTimeout(() => {
      generateNewPair();
    }, 2000);
  };

  const getItemSize = (item: Item) => {
    return item.size * 30 + 80;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-purple-600">学习大和小</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
                <Star className="text-yellow-500 fill-yellow-500" size={24} />
                <span className="text-2xl font-bold text-yellow-700">{score}</span>
              </div>
              <button
                onClick={generateNewPair}
                className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition-all transform hover:scale-110"
                title="换一题"
              >
                <RefreshCw size={24} />
              </button>
              <button
                onClick={() => setScore(0)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full transition-all transform hover:scale-110 font-semibold"
                title="重新计数"
              >
                重新开始
              </button>
            </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-700 mb-2">
              哪一个更大？
            </h2>
            <p className="text-xl text-gray-500">点击你认为更大的物体</p>
          </div>

          <div className="flex justify-center items-end gap-8 mb-8 min-h-[300px]">
            {pair.map((item, index) => (
              <button
                key={index}
                onClick={() => !showFeedback && handleChoice(index)}
                disabled={showFeedback}
                className="flex flex-col items-center gap-4 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-3xl shadow-lg hover:shadow-xl"
                style={{ minWidth: '200px' }}
              >
                <div 
                  className="transition-all duration-300"
                  style={{ 
                    fontSize: `${getItemSize(item)}px`,
                    lineHeight: 1
                  }}
                >
                  {item.emoji}
                </div>
                <span className="text-2xl font-semibold text-gray-700">
                  {item.name}
                </span>
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className={`text-center p-6 rounded-2xl text-2xl font-bold transition-all ${
              feedback.includes('太棒了') 
                ? 'bg-green-100 text-green-700' 
                : 'bg-orange-100 text-orange-700'
            }`}>
              {feedback}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <p className="text-gray-600 text-lg">
            💡 <strong>小提示：</strong>观察图片大小，选择更大的物体！
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
