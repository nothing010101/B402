import React, { useState, useEffect } from 'react';
import { Play, Square, Wallet, Settings, Activity, Clock, TrendingUp, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

const B402Dashboard = () => {
  const [botStatus, setBotStatus] = useState('stopped'); // stopped, running, paused
  const [currentLoop, setCurrentLoop] = useState(0);
  const [totalLoops, setTotalLoops] = useState(5);
  const [currentWallet, setCurrentWallet] = useState(null);
  const [logs, setLogs] = useState([]);
  const [walletHistory, setWalletHistory] = useState([]);
  const [stats, setStats] = useState({
    totalMinted: 0,
    totalTransferred: 0,
    successRate: 0,
    totalBNB: '0',
    totalUSDT: '0'
  });
  
  const [config, setConfig] = useState({
    twitterUser: '',
    twitterPass: '',
    discordEmail: '',
    discordPass: '',
    initialPrivateKey: '',
    nftContract: '',
    loopCount: 5,
    delayBetweenLoops: 30
  });

  const [showSettings, setShowSettings] = useState(false);

  // Simulate bot activity
  useEffect(() => {
    if (botStatus === 'running') {
      const interval = setInterval(() => {
        addLog('info', `Processing loop ${currentLoop + 1}/${totalLoops}...`);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [botStatus, currentLoop, totalLoops]);

  const addLog = (type, message) => {
    const newLog = {
      id: Date.now(),
      type,
      message,
      timestamp: new Date().toLocaleTimeString()
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  const generateMockWallet = () => {
    const randomHex = () => Math.floor(Math.random() * 16).toString(16);
    const address = '0x' + Array(40).fill(0).map(() => randomHex()).join('');
    return {
      address,
      bnb: (Math.random() * 0.5).toFixed(4),
      usdt: (Math.random() * 10).toFixed(2),
      nfts: Math.floor(Math.random() * 3),
      createdAt: new Date().toISOString()
    };
  };

  const startBot = () => {
    if (!config.twitterUser || !config.discordEmail || !config.nftContract) {
      addLog('error', 'Please configure all required settings first!');
      return;
    }

    setBotStatus('running');
    setCurrentLoop(0);
    addLog('success', '🚀 Bot started successfully!');
    
    // Simulate bot process
    simulateBotLoop();
  };

  const simulateBotLoop = () => {
    const wallet = generateMockWallet();
    setCurrentWallet(wallet);
    addLog('info', `💼 Wallet: ${wallet.address}`);
    
    setTimeout(() => addLog('info', '🐦 Connecting Twitter...'), 1000);
    setTimeout(() => addLog('success', '✅ Twitter connected'), 2000);
    setTimeout(() => addLog('info', '💬 Connecting Discord...'), 3000);
    setTimeout(() => addLog('success', '✅ Discord connected'), 4000);
    setTimeout(() => addLog('info', '🎁 Minting NFT...'), 5000);
    setTimeout(() => {
      addLog('success', '✅ NFT Minted!');
      setStats(prev => ({ ...prev, totalMinted: prev.totalMinted + 1 }));
    }, 8000);
    
    setTimeout(() => {
      addLog('info', '📤 Transferring assets to new wallet...');
      const newWallet = generateMockWallet();
      setWalletHistory(prev => [...prev, wallet]);
      setCurrentWallet(newWallet);
      addLog('success', `✅ Assets transferred to ${newWallet.address}`);
      setStats(prev => ({ 
        ...prev, 
        totalTransferred: prev.totalTransferred + 1,
        totalBNB: (parseFloat(prev.totalBNB) + parseFloat(wallet.bnb)).toFixed(4),
        totalUSDT: (parseFloat(prev.totalUSDT) + parseFloat(wallet.usdt)).toFixed(2)
      }));
      
      const nextLoop = currentLoop + 1;
      setCurrentLoop(nextLoop);
      
      if (nextLoop < totalLoops) {
        addLog('info', `⏳ Waiting ${config.delayBetweenLoops}s before next loop...`);
        setTimeout(() => simulateBotLoop(), config.delayBetweenLoops * 1000);
      } else {
        stopBot();
        addLog('success', '🎉 All loops completed!');
      }
    }, 10000);
  };

  const stopBot = () => {
    setBotStatus('stopped');
    addLog('info', '⏹️ Bot stopped');
  };

  const LogEntry = ({ log }) => {
    const icons = {
      info: <AlertCircle className="w-4 h-4 text-blue-400" />,
      success: <CheckCircle className="w-4 h-4 text-green-400" />,
      error: <XCircle className="w-4 h-4 text-red-400" />
    };

    const colors = {
      info: 'border-l-blue-500',
      success: 'border-l-green-500',
      error: 'border-l-red-500'
    };

    return (
      <div className={`border-l-4 ${colors[log.type]} bg-gray-800 p-3 mb-2 rounded`}>
        <div className="flex items-start gap-2">
          {icons[log.type]}
          <div className="flex-1">
            <p className="text-sm text-gray-300">{log.message}</p>
            <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              B402 Auto Mint Bot
            </h1>
            <p className="text-gray-400 mt-1">Automated NFT Minting & Transfer System</p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
            
            {botStatus === 'running' ? (
              <button
                onClick={stopBot}
                className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
              >
                <Square className="w-4 h-4" />
                Stop Bot
              </button>
            ) : (
              <button
                onClick={startBot}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition"
              >
                <Play className="w-4 h-4" />
                Start Bot
              </button>
            )}
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Configuration</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Twitter Username</label>
                <input
                  type="text"
                  value={config.twitterUser}
                  onChange={(e) => setConfig({...config, twitterUser: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="@username"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Twitter Password</label>
                <input
                  type="password"
                  value={config.twitterPass}
                  onChange={(e) => setConfig({...config, twitterPass: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Discord Email</label>
                <input
                  type="email"
                  value={config.discordEmail}
                  onChange={(e) => setConfig({...config, discordEmail: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Discord Password</label>
                <input
                  type="password"
                  value={config.discordPass}
                  onChange={(e) => setConfig({...config, discordPass: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">NFT Contract Address</label>
                <input
                  type="text"
                  value={config.nftContract}
                  onChange={(e) => setConfig({...config, nftContract: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="0x..."
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Initial Private Key (Optional)</label>
                <input
                  type="password"
                  value={config.initialPrivateKey}
                  onChange={(e) => setConfig({...config, initialPrivateKey: e.target.value})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  placeholder="Leave empty to auto-generate"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Loop Count</label>
                <input
                  type="number"
                  value={config.loopCount}
                  onChange={(e) => {
                    setConfig({...config, loopCount: parseInt(e.target.value)});
                    setTotalLoops(parseInt(e.target.value));
                  }}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  min="1"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Delay Between Loops (seconds)</label>
                <input
                  type="number"
                  value={config.delayBetweenLoops}
                  onChange={(e) => setConfig({...config, delayBetweenLoops: parseInt(e.target.value)})}
                  className="w-full bg-gray-700 px-4 py-2 rounded border border-gray-600 focus:border-yellow-500 outline-none"
                  min="10"
                  max="300"
                />
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Status</span>
              <Activity className="w-4 h-4 text-yellow-500" />
            </div>
            <p className="text-2xl font-bold capitalize">{botStatus}</p>
            <p className="text-xs text-gray-500 mt-1">Loop {currentLoop}/{totalLoops}</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">NFTs Minted</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-2xl font-bold">{stats.totalMinted}</p>
            <p className="text-xs text-gray-500 mt-1">Total minted</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Total BNB</span>
              <Wallet className="w-4 h-4 text-yellow-500" />
            </div>
            <p className="text-2xl font-bold">{stats.totalBNB}</p>
            <p className="text-xs text-gray-500 mt-1">Transferred</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Total USDT</span>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-2xl font-bold">${stats.totalUSDT}</p>
            <p className="text-xs text-gray-500 mt-1">Transferred</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Current Wallet */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-yellow-500" />
              Current Wallet
            </h2>
            {currentWallet ? (
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Address</p>
                  <p className="text-sm font-mono bg-gray-900 p-2 rounded break-all">
                    {currentWallet.address}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <p className="text-xs text-gray-400">BNB</p>
                    <p className="text-lg font-bold text-yellow-500">{currentWallet.bnb}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">USDT</p>
                    <p className="text-lg font-bold text-green-500">${currentWallet.usdt}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">NFTs</p>
                    <p className="text-lg font-bold text-blue-500">{currentWallet.nfts}</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No active wallet</p>
            )}
          </div>

          {/* Activity Logs */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              Activity Logs
            </h2>
            <div className="h-64 overflow-y-auto space-y-2">
              {logs.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No logs yet</p>
              ) : (
                logs.map(log => <LogEntry key={log.id} log={log} />)
              )}
            </div>
          </div>
        </div>

        {/* Wallet History */}
        <div className="bg-gray-800 rounded-lg p-6 mt-6">
          <h2 className="text-xl font-bold mb-4">Wallet History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-400 font-normal text-sm">Address</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-normal text-sm">BNB</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-normal text-sm">USDT</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-normal text-sm">NFTs</th>
                  <th className="text-left py-3 px-4 text-gray-400 font-normal text-sm">Created</th>
                </tr>
              </thead>
              <tbody>
                {walletHistory.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-gray-500">
                      No wallet history yet
                    </td>
                  </tr>
                ) : (
                  walletHistory.map((wallet, i) => (
                    <tr key={i} className="border-b border-gray-700 hover:bg-gray-750">
                      <td className="py-3 px-4 font-mono text-sm">{wallet.address.slice(0, 12)}...{wallet.address.slice(-8)}</td>
                      <td className="py-3 px-4 text-yellow-500">{wallet.bnb}</td>
                      <td className="py-3 px-4 text-green-500">${wallet.usdt}</td>
                      <td className="py-3 px-4 text-blue-500">{wallet.nfts}</td>
                      <td className="py-3 px-4 text-gray-400 text-sm">{new Date(wallet.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default B402Dashboard;
